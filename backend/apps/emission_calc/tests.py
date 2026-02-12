import unittest

from .calculator import EmissionInput, calculate_co2e


class CalculatorTests(unittest.TestCase):
    def test_calculate_co2e(self):
        result = calculate_co2e(EmissionInput(quantity=5000, emission_factor=0.85))
        self.assertEqual(result, 4.25)


if __name__ == '__main__':
    unittest.main()
