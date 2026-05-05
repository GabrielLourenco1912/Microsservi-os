package dev.lourencogabriel.transactionservice.dto.validation;

import jakarta.validation.groups.Default;

public interface ValidationGroup {
    interface OnCreate extends Default {}
    interface OnUpdate extends Default {}
}
