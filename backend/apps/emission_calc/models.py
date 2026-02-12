import uuid

from django.core.validators import MinValueValidator
from django.db import models


class EmissionFactorLibrary(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    name = models.CharField(max_length=200)
    category = models.CharField(max_length=50)
    subcategory = models.CharField(max_length=100, blank=True)
    co2_factor = models.FloatField(validators=[MinValueValidator(0)])
    ch4_factor = models.FloatField(default=0, validators=[MinValueValidator(0)])
    n2o_factor = models.FloatField(default=0, validators=[MinValueValidator(0)])
    source = models.CharField(max_length=20)
    source_year = models.IntegerField()
    is_active = models.BooleanField(default=True)

    @property
    def total_co2e(self):
        return self.co2_factor + (self.ch4_factor * 28) + (self.n2o_factor * 265)
