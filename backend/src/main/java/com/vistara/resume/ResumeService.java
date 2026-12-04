package com.vistara.resume;

import com.vistara.common.ApiException;
import com.vistara.resume.ResumeDtos.ResumeDetail;
import com.vistara.resume.ResumeDtos.ResumeSummary;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

@Service
public class ResumeService {

    private static final int MIN_TEXT_LENGTH = 50;
    private static final int MAX_TEXT_LENGTH = 30000;

    private final ResumeRepository resumeRepository;
    private final PdfTextService pdfTextService;

    public ResumeService(ResumeRepository resumeRepository, PdfTextService pdfTextService) {
        this.resumeRepository = resumeRepository;
        this.pdfTextService = pdfTextService;
    }

    public ResumeDetail uploadPdf(Long userId, MultipartFile file) {
        String raw = pdfTextService.extract(file);
        String name = file.getOriginalFilename();
        if (name == null || name.isBlank()) {
            name = "resume.pdf";
        }
        return save(userId, shorten(name.trim(), 200), raw);
    }

    public ResumeDetail saveText(Long userId, String title, String text) {
        return save(userId, shorten(title.trim(), 200), text);
    }

    public List<ResumeSummary> list(Long userId) {
        return resumeRepository.findByUserIdOrderByCreatedAtDesc(userId).stream()
                .map(r -> new ResumeSummary(r.getId(), r.getFileName(), r.getCharCount(),
                        shorten(r.getTextContent(), 200), r.getCreatedAt()))
                .toList();
    }

    public ResumeDetail get(Long userId, Long resumeId) {
        Resume r = resumeRepository.findByIdAndUserId(resumeId, userId)
                .orElseThrow(() -> ApiException.notFound("Resume not found"));
        return toDetail(r);
    }

    public void delete(Long userId, Long resumeId) {
        Resume r = resumeRepository.findByIdAndUserId(resumeId, userId)
                .orElseThrow(() -> ApiException.notFound("Resume not found"));
        resumeRepository.delete(r);
    }

    /** Returns the stored text of a resume owned by the user. Used by the analysis module. */
    public String getTextForUser(Long userId, Long resumeId) {
        return resumeRepository.findByIdAndUserId(resumeId, userId)
                .orElseThrow(() -> ApiException.notFound("Resume not found"))
                .getTextContent();
    }

    private ResumeDetail save(Long userId, String fileName, String rawText) {
        String text = normalize(rawText);
        if (text.length() < MIN_TEXT_LENGTH) {
            throw ApiException.unprocessable(
                    "Very little text was found. The PDF may be a scanned image. Please paste the text instead.");
        }
        if (text.length() > MAX_TEXT_LENGTH) {
            text = text.substring(0, MAX_TEXT_LENGTH);
        }
        Resume saved = resumeRepository.save(new Resume(userId, fileName, text));
        return toDetail(saved);
    }

    private String normalize(String s) {
        if (s == null) {
            return "";
        }
        return s.replace("\u0000", "")
                .replace("\r\n", "\n")
                .replace('\r', '\n')
                .replaceAll("[ \\t]+", " ")
                .replaceAll("\\n{3,}", "\n\n")
                .trim();
    }

    private String shorten(String s, int max) {
        return s.length() <= max ? s : s.substring(0, max);
    }

    private ResumeDetail toDetail(Resume r) {
        return new ResumeDetail(r.getId(), r.getFileName(), r.getCharCount(),
                r.getTextContent(), r.getCreatedAt());
    }
}