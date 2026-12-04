package com.vistara.resume;

import com.vistara.resume.ResumeDtos.PasteResumeRequest;
import com.vistara.resume.ResumeDtos.ResumeDetail;
import com.vistara.resume.ResumeDtos.ResumeSummary;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/resumes")
public class ResumeController {

    private final ResumeService resumeService;

    public ResumeController(ResumeService resumeService) {
        this.resumeService = resumeService;
    }

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @ResponseStatus(HttpStatus.CREATED)
    public ResumeDetail upload(Authentication auth, @RequestPart("file") MultipartFile file) {
        return resumeService.uploadPdf(userId(auth), file);
    }

    @PostMapping(value = "/text", consumes = MediaType.APPLICATION_JSON_VALUE)
    @ResponseStatus(HttpStatus.CREATED)
    public ResumeDetail paste(Authentication auth, @Valid @RequestBody PasteResumeRequest request) {
        return resumeService.saveText(userId(auth), request.title(), request.text());
    }

    @GetMapping
    public List<ResumeSummary> list(Authentication auth) {
        return resumeService.list(userId(auth));
    }

    @GetMapping("/{id}")
    public ResumeDetail get(Authentication auth, @PathVariable Long id) {
        return resumeService.get(userId(auth), id);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(Authentication auth, @PathVariable Long id) {
        resumeService.delete(userId(auth), id);
    }

    private Long userId(Authentication auth) {
        return (Long) auth.getPrincipal();
    }
}