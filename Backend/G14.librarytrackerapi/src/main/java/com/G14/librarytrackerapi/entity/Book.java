package com.G14.librarytrackerapi.entity;

import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "books")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@ToString(exclude = "user") // Prevents infinite loops/lazy loading triggers during logging
@EqualsAndHashCode(of = "id") // Ensures safe behavior in collections
public class Book {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    @Column(nullable = false)
    private String author;

    private String status; 

    private Integer rating; 

    @Column(name = "personal_notes", length = 1000)
    private String personalNotes;

    @Column(name = "pdf_file_name")
    private String pdfFileName;

    @Lob
    @JdbcTypeCode(SqlTypes.VARBINARY)
    @Column(name = "pdf_data", columnDefinition = "BYTEA")
    private byte[] pdfData;

    @Column(name = "cover_image_url")
    private String coverImageUrl;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;
}