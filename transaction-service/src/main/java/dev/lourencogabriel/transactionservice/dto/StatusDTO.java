package dev.lourencogabriel.transactionservice.dto;

import dev.lourencogabriel.transactionservice.enums.Status;
import jakarta.validation.constraints.NotNull;

public record StatusDTO(@NotNull(message = "Status required") Status status) {}
