from dataclasses import dataclass


@dataclass
class EmissionInput:
    quantity: float
    emission_factor: float


def calculate_co2e(data: EmissionInput) -> float:
    """Basit CO2e hesabı (ton)."""
    return round((data.quantity * data.emission_factor) / 1000, 4)
