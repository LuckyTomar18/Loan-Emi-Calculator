import { Component, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-emi-calculator',
  templateUrl: './emi-calculator.component.html',
  styleUrls: ['./emi-calculator.component.css']
})
export class EmiCalculatorComponent implements OnDestroy {

  emiForm: FormGroup;

  monthlyEmi: number = 0;
  totalInterest: number = 0;
  totalPayment: number = 0;
  isCalculated: boolean = false;

  private formSubscription: Subscription;

  constructor(private fb: FormBuilder) {

    this.emiForm = this.fb.group({

      amount: [500000, [
        Validators.required,
        Validators.min(1000),
        Validators.max(100000000)
      ]],

      interestRate: [10, [
        Validators.required,
        Validators.min(0),
        Validators.max(100)
      ]],

      tenure: [5, [
        Validators.required,
        Validators.min(1),
        Validators.max(40),
        Validators.pattern(/^\d+$/)
      ]]

    });

    // Calculate EMI on page load
    this.calculateEMI();

    // Recalculate whenever input changes
    this.formSubscription =
      this.emiForm.valueChanges.subscribe(() => {
        this.calculateEMI();
      });
  }

  // Calculate monthly EMI
  calculateEMI(): void {

    if (this.emiForm.invalid) {

      this.isCalculated = false;
      this.monthlyEmi = 0;
      this.totalInterest = 0;
      this.totalPayment = 0;

      return;
    }

    const principal = Number(this.emiForm.value.amount);

    const annualRate =
      Number(this.emiForm.value.interestRate);

    const monthlyRate = annualRate / 1200;

    const months =
      Number(this.emiForm.value.tenure) * 12;

    if (monthlyRate === 0) {

      this.monthlyEmi = principal / months;

    } else {

      this.monthlyEmi =
        (principal * monthlyRate) /
        (-Math.expm1(
          -months * Math.log1p(monthlyRate)
        ));

    }

    this.totalPayment = this.monthlyEmi * months;

    this.totalInterest = Math.max(
      0,
      this.totalPayment - principal
    );

    this.isCalculated = true;
  }

  // Handle Calculate button
  onSubmit(): void {

    this.emiForm.markAllAsTouched();

    this.calculateEMI();
  }

  // Update form values from sliders
  updateSlider(field: string, event: Event): void {

    const input = event.target as HTMLInputElement;

    const control = this.emiForm.get(field);

    control?.markAsDirty();
    control?.markAsTouched();
    control?.setValue(Number(input.value));
  }

  // Principal percentage for chart
  get principalPercentage(): number {

    if (this.totalPayment <= 0) {
      return 0;
    }

    return Math.min(
      100,
      Math.max(
        0,
        (Number(this.emiForm.value.amount) /
          this.totalPayment) * 100
      )
    );
  }

  // Interest percentage for chart
  get interestPercentage(): number {

    if (this.totalPayment <= 0) {
      return 0;
    }

    return 100 - this.principalPercentage;
  }

  // Dynamic doughnut chart
  get chartBackground(): string {

    return `conic-gradient(
      #123c62 0% ${this.principalPercentage}%,
      #14b8a6 ${this.principalPercentage}% 100%
    )`;
  }

  // Format amount in Indian currency
  formatCurrency(value: number): string {

    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(value);
  }

  // Reset calculator
  resetForm(): void {

    this.emiForm.reset({
      amount: 500000,
      interestRate: 10,
      tenure: 5
    });

    this.calculateEMI();
  }

  // Prevent subscription memory leaks
  ngOnDestroy(): void {

    this.formSubscription.unsubscribe();
  }
}