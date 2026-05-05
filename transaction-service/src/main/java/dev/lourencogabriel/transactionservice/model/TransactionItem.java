package dev.lourencogabriel.transactionservice.model;

import com.github.f4b6a3.ulid.UlidCreator;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Entity
@NoArgsConstructor
@AllArgsConstructor
public class TransactionItem {
    @Id
    private String id;
    @Column(nullable = false)
    private String productId;
    @Column(nullable = false)
    private String productSku;
    @Column(nullable = false)
    private String productName;
    @Column(nullable = false)
    private int price_at_sale;
    @Column(nullable = false)
    private int quantity;
    @Column(nullable = false, updatable = false)
    private LocalDateTime created_at;
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "transaction_id", nullable = false)
    private Transaction transaction;

    @PrePersist
    private void initAttributes() {
        if (this.id == null) {
            this.id = UlidCreator.getUlid().toString();
        }
        if(this.created_at == null) {
            this.created_at = LocalDateTime.now();
        }
    }
}
