package com.abctech.crm.upload.specification;

import com.abctech.crm.upload.entity.FileUpload;
import org.springframework.data.jpa.domain.Specification;

/**
 * FileUpload JPA Specification for dynamic filtering.
 */
public class FileUploadSpecification {

    private FileUploadSpecification() {}

    /**
     * Filter by not-deleted records.
     */
    public static Specification<FileUpload> notDeleted() {
        return (root, query, cb) -> cb.equal(root.get("isDeleted"), false);
    }

    // TODO: Add more specification methods when module task is implemented
}
