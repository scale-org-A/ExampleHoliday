package com.abctech.crm.upload.controller;

import com.abctech.crm.common.ApiResponse;
import com.abctech.crm.upload.entity.FileUpload;
import com.abctech.crm.upload.service.UploadService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.core.io.FileSystemResource;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import java.io.File;

@RestController
@RequestMapping("/v1/uploads")
@RequiredArgsConstructor
@Tag(name = "File Upload Management")
@SecurityRequirement(name = "bearerAuth")
public class UploadController {

    private final UploadService uploadService;

    @Operation(summary = "Upload image, document, avatar, or attachment")
    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'SALES')")
    public ResponseEntity<ApiResponse<FileUpload>> upload(
            @RequestParam("file") MultipartFile file,
            @RequestParam(value = "entityType", required = false) String entityType,
            @RequestParam(value = "entityId", required = false) Long entityId) {
        return ResponseEntity.ok(ApiResponse.success("File uploaded successfully", uploadService.uploadFile(file, entityType, entityId)));
    }

    @Operation(summary = "Download/View uploaded file by ID")
    @GetMapping("/{id}")
    public ResponseEntity<Resource> download(@PathVariable Long id) {
        FileUpload fileUpload = uploadService.getFile(id);
        File file = new File(fileUpload.getFilePath());
        Resource resource = new FileSystemResource(file);

        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "inline; filename=\"" + fileUpload.getOriginalName() + "\"")
                .contentType(MediaType.parseMediaType(fileUpload.getContentType() != null ? fileUpload.getContentType() : "application/octet-stream"))
                .body(resource);
    }
}