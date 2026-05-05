package dev.lourencogabriel.transactionservice.model;

import com.github.f4b6a3.ulid.UlidCreator;
import dev.lourencogabriel.transactionservice.enums.Status;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Data
@Entity
@NoArgsConstructor
@AllArgsConstructor
public class Transaction
{
    @Id
    private String id;
    @Column(nullable = false)
    private String clientId;
    @Column(nullable = false)
    private String clientName;
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Status status;
    @Column(nullable = false, updatable = false)
    private LocalDateTime created_at;
    @Column(nullable = false)
    private LocalDateTime updated_at;
    @OneToMany(mappedBy = "transaction", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<TransactionItem> items = new ArrayList<>();

    @PrePersist
    private void initAttributes() {
        if (this.id == null) {
            this.id = UlidCreator.getUlid().toString();
        }
        if(this.created_at == null) {
            this.created_at = LocalDateTime.now();
        }
        if(this.status == null) {
            this.status = Status.PENDING;
        }
        this.updated_at = LocalDateTime.now();
    }
}