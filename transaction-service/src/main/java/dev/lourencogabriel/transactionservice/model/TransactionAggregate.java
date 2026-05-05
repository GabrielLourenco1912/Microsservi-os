package dev.lourencogabriel.transactionservice.model;

import com.github.f4b6a3.ulid.UlidCreator;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@NoArgsConstructor
public class TransactionAggregate {
    @Id
    private String correlationId;
    @NotNull
    private boolean clientRespond = false;
    @NotNull
    private boolean productRespond = false;
    @NotNull
    private boolean clientApproved = false;
    @NotNull
    private boolean productApproved = false;

    public TransactionAggregate(String correlationId) {
        this.correlationId = correlationId;
    }
}
