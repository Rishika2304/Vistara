package com.vistara.resume;

import com.vistara.common.ApiException;
import java.io.IOException;
import org.apache.pdfbox.Loader;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.pdmodel.encryption.InvalidPasswordException;
import org.apache.pdfbox.text.PDFTextStripper;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

/** Reads text from uploaded PDFs. The file itself is never stored; only cleaned text is returned. */
@Service
public class PdfTextService {

    private static final int MAX_PAGES = 10;

    private final TextCleaner textCleaner;

    public PdfTextService(TextCleaner textCleaner) {
        this.textCleaner = textCleaner;
    }

    public String extract(MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw ApiException.badRequest("Please choose a PDF file to upload");
        }
        try {
            return extract(file.getBytes());
        } catch (IOException e) {
            throw ApiException.badRequest("Could not read the uploaded file");
        }
    }

    public String extract(byte[] bytes) {
        if (bytes == null || !looksLikePdf(bytes)) {
            throw ApiException.badRequest("Only PDF files are accepted");
        }
        try (PDDocument doc = Loader.loadPDF(bytes)) {
            if (!doc.getCurrentAccessPermission().canExtractContent()) {
                throw ApiException.unprocessable(
                        "This PDF does not allow text extraction. Please paste the text instead.");
            }
            if (doc.getNumberOfPages() > MAX_PAGES) {
                throw ApiException.badRequest("Resume has more than " + MAX_PAGES + " pages");
            }
            PDFTextStripper stripper = new PDFTextStripper();
            stripper.setSortByPosition(true);
            return textCleaner.clean(stripper.getText(doc));
        } catch (InvalidPasswordException e) {
            throw ApiException.unprocessable(
                    "This PDF is password protected. Remove the password or paste the text instead.");
        } catch (IOException e) {
            throw ApiException.unprocessable(
                    "Could not read this PDF. It may be damaged. You can paste the text instead.");
        }
    }

    private boolean looksLikePdf(byte[] b) {
        return b.length > 4 && b[0] == '%' && b[1] == 'P' && b[2] == 'D' && b[3] == 'F';
    }
}