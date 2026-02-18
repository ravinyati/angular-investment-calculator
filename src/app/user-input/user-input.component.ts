import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InvestmentService } from '../investment.service';

@Component({
  selector: 'app-user-input',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './user-input.component.html',
  styleUrl: './user-input.component.css',
})
export class UserInputComponent {
  enteredIniitilaInvestment = '0';
  enteredAnnualInvestment = '0';
  enteredExpectedReturn = '0';
  expectedDuration = '0';

  private InvestmentService = inject(InvestmentService);

  onSubmit() {
    this.InvestmentService.calculateInvestmentResults({
      initialInvestment: +this.enteredIniitilaInvestment,
      annualInvestment: +this.enteredAnnualInvestment,
      expectedReturn: +this.enteredExpectedReturn,
      duration: +this.expectedDuration,
    });
  }
}
