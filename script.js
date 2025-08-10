// Financial Loan Calculator - JavaScript Implementation

class LoanCalculator {
    constructor() {
        this.initializeEventListeners();
        this.setDefaultDate();
        this.amortizationData = [];
    }

    initializeEventListeners() {
        const form = document.getElementById('loanForm');
        const resetBtn = document.getElementById('resetBtn');
        const shareBtn = document.getElementById('shareBtn');
        const downloadBtn = document.getElementById('downloadBtn');

        form.addEventListener('submit', (e) => this.handleFormSubmit(e));
        resetBtn.addEventListener('click', () => this.resetForm());
        shareBtn.addEventListener('click', () => this.shareResults());
        downloadBtn.addEventListener('click', () => this.downloadCSV());

        // Real-time validation
        const inputs = form.querySelectorAll('input, select');
        inputs.forEach(input => {
            input.addEventListener('blur', () => this.validateField(input));
            input.addEventListener('input', () => this.clearFieldError(input));
        });
    }

    setDefaultDate() {
        const startDateInput = document.getElementById('startDate');
        const today = new Date();
        const nextMonth = new Date(today.getFullYear(), today.getMonth() + 1, 1);
        startDateInput.value = nextMonth.toISOString().split('T')[0];
    }

    handleFormSubmit(e) {
        e.preventDefault();
        
        if (this.validateForm()) {
            this.calculateLoan();
        }
    }

    validateForm() {
        const inputs = document.querySelectorAll('#loanForm input[required], #loanForm select[required]');
        let isValid = true;

        inputs.forEach(input => {
            if (!this.validateField(input)) {
                isValid = false;
            }
        });

        return isValid;
    }

    validateField(field) {
        const value = field.value.trim();
        let isValid = true;
        let errorMessage = '';

        // Clear previous errors
        this.clearFieldError(field);

        // Required field validation
        if (!value) {
            errorMessage = 'This field is required';
            isValid = false;
        } else {
            // Field-specific validation
            switch (field.id) {
                case 'loanAmount':
                    const amount = parseFloat(value);
                    if (amount <= 0) {
                        errorMessage = 'Loan amount must be greater than 0';
                        isValid = false;
                    } else if (amount > 10000000) {
                        errorMessage = 'Loan amount cannot exceed $10,000,000';
                        isValid = false;
                    }
                    break;

                case 'interestRate':
                    const rate = parseFloat(value);
                    if (rate < 0) {
                        errorMessage = 'Interest rate cannot be negative';
                        isValid = false;
                    } else if (rate > 50) {
                        errorMessage = 'Interest rate cannot exceed 50%';
                        isValid = false;
                    }
                    break;

                case 'loanTerm':
                    const term = parseInt(value);
                    if (term <= 0) {
                        errorMessage = 'Loan term must be greater than 0';
                        isValid = false;
                    } else if (term > 50) {
                        errorMessage = 'Loan term cannot exceed 50 years/months';
                        isValid = false;
                    }
                    break;

                case 'startDate':
                    const selectedDate = new Date(value);
                    const today = new Date();
                    today.setHours(0, 0, 0, 0);
                    
                    if (selectedDate < today) {
                        errorMessage = 'Start date cannot be in the past';
                        isValid = false;
                    }
                    break;
            }
        }

        if (!isValid) {
            this.showFieldError(field, errorMessage);
        }

        return isValid;
    }

    showFieldError(field, message) {
        field.classList.add('is-invalid');
        const feedback = field.parentNode.querySelector('.invalid-feedback') || 
                        field.nextElementSibling;
        if (feedback && feedback.classList.contains('invalid-feedback')) {
            feedback.textContent = message;
        }
    }

    clearFieldError(field) {
        field.classList.remove('is-invalid');
        const feedback = field.parentNode.querySelector('.invalid-feedback') || 
                        field.nextElementSibling;
        if (feedback && feedback.classList.contains('invalid-feedback')) {
            feedback.textContent = '';
        }
    }

    calculateLoan() {
        try {
            // Get form values
            const loanAmount = parseFloat(document.getElementById('loanAmount').value);
            const annualRate = parseFloat(document.getElementById('interestRate').value);
            const loanTerm = parseInt(document.getElementById('loanTerm').value);
            const termType = document.getElementById('termType').value;
            const paymentFrequency = document.getElementById('paymentFrequency').value;
            const startDate = new Date(document.getElementById('startDate').value);

            // Calculate payment frequency per year
            const paymentsPerYear = this.getPaymentsPerYear(paymentFrequency);
            
            // Convert loan term to total number of payments
            const totalPayments = termType === 'years' ? 
                loanTerm * paymentsPerYear : 
                Math.ceil(loanTerm * paymentsPerYear / 12);

            // Calculate periodic interest rate
            const periodicRate = (annualRate / 100) / paymentsPerYear;

            // Calculate payment amount using amortization formula
            let paymentAmount;
            if (periodicRate === 0) {
                // Handle zero interest rate case
                paymentAmount = loanAmount / totalPayments;
            } else {
                paymentAmount = loanAmount * 
                    (periodicRate * Math.pow(1 + periodicRate, totalPayments)) / 
                    (Math.pow(1 + periodicRate, totalPayments) - 1);
            }

            // Generate amortization schedule
            this.generateAmortizationSchedule(
                loanAmount, 
                paymentAmount, 
                periodicRate, 
                totalPayments, 
                startDate, 
                paymentFrequency
            );

            // Calculate totals
            const totalPaymentAmount = paymentAmount * totalPayments;
            const totalInterest = totalPaymentAmount - loanAmount;

            // Calculate payoff date
            const payoffDate = this.calculatePayoffDate(startDate, totalPayments, paymentFrequency);

            // Display results
            this.displayResults({
                paymentAmount,
                totalPaymentAmount,
                totalInterest,
                payoffDate,
                paymentFrequency
            });

        } catch (error) {
            console.error('Calculation error:', error);
            this.showError('An error occurred during calculation. Please check your inputs.');
        }
    }

    getPaymentsPerYear(frequency) {
        switch (frequency) {
            case 'weekly': return 52;
            case 'biweekly': return 26;
            case 'monthly': return 12;
            default: return 12;
        }
    }

    generateAmortizationSchedule(principal, payment, rate, totalPayments, startDate, frequency) {
        this.amortizationData = [];
        let balance = principal;
        let currentDate = new Date(startDate);

        for (let i = 1; i <= totalPayments; i++) {
            const interestPayment = balance * rate;
            let principalPayment = payment - interestPayment;
            
            // Handle final payment
            if (balance < principalPayment) {
                principalPayment = balance;
                payment = principalPayment + interestPayment;
            }
            
            balance -= principalPayment;
            
            this.amortizationData.push({
                paymentNumber: i,
                date: new Date(currentDate),
                payment: payment,
                principal: principalPayment,
                interest: interestPayment,
                balance: Math.max(0, balance)
            });

            // Calculate next payment date
            currentDate = this.getNextPaymentDate(currentDate, frequency);

            // Break if balance is paid off
            if (balance <= 0.01) break;
        }

        this.displayAmortizationTable();
    }

    getNextPaymentDate(currentDate, frequency) {
        const nextDate = new Date(currentDate);
        
        switch (frequency) {
            case 'weekly':
                nextDate.setDate(nextDate.getDate() + 7);
                break;
            case 'biweekly':
                nextDate.setDate(nextDate.getDate() + 14);
                break;
            case 'monthly':
                nextDate.setMonth(nextDate.getMonth() + 1);
                break;
        }
        
        return nextDate;
    }

    calculatePayoffDate(startDate, totalPayments, frequency) {
        let payoffDate = new Date(startDate);
        
        for (let i = 1; i < totalPayments; i++) {
            payoffDate = this.getNextPaymentDate(payoffDate, frequency);
        }
        
        return payoffDate;
    }

    displayResults(results) {
        // Update payment summary
        document.getElementById('monthlyPayment').textContent = 
            this.formatCurrency(results.paymentAmount);
        document.getElementById('totalPayments').textContent = 
            this.formatCurrency(results.totalPaymentAmount);
        document.getElementById('totalInterest').textContent = 
            this.formatCurrency(results.totalInterest);
        document.getElementById('payoffDate').textContent = 
            results.payoffDate.toLocaleDateString();

        // Update payment frequency label
        const paymentLabel = document.querySelector('#monthlyPayment').nextElementSibling;
        const frequencyMap = {
            'weekly': 'Weekly Payment',
            'biweekly': 'Bi-weekly Payment',
            'monthly': 'Monthly Payment'
        };
        paymentLabel.textContent = frequencyMap[results.paymentFrequency] || 'Payment Amount';

        // Show results section with animation
        const resultsSection = document.getElementById('resultsSection');
        resultsSection.classList.remove('d-none');
        resultsSection.classList.add('fade-in-up');

        // Scroll to results
        resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    displayAmortizationTable() {
        const tableBody = document.getElementById('amortizationTable');
        tableBody.innerHTML = '';

        this.amortizationData.forEach(payment => {
            const row = tableBody.insertRow();
            row.innerHTML = `
                <td>${payment.paymentNumber}</td>
                <td>${payment.date.toLocaleDateString()}</td>
                <td>${this.formatCurrency(payment.payment)}</td>
                <td>${this.formatCurrency(payment.principal)}</td>
                <td>${this.formatCurrency(payment.interest)}</td>
                <td>${this.formatCurrency(payment.balance)}</td>
            `;

            // Highlight final payment
            if (payment.balance === 0) {
                row.classList.add('table-success');
            }
        });
    }

    formatCurrency(amount) {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(amount);
    }

    resetForm() {
        // Reset form
        document.getElementById('loanForm').reset();
        
        // Clear validation errors
        const errorFields = document.querySelectorAll('.is-invalid');
        errorFields.forEach(field => this.clearFieldError(field));
        
        // Hide results
        document.getElementById('resultsSection').classList.add('d-none');
        
        // Reset default date
        this.setDefaultDate();
        
        // Clear amortization data
        this.amortizationData = [];
    }

    shareResults() {
        if (this.amortizationData.length === 0) {
            this.showError('No results to share. Please calculate first.');
            return;
        }

        const loanAmount = document.getElementById('loanAmount').value;
        const interestRate = document.getElementById('interestRate').value;
        const loanTerm = document.getElementById('loanTerm').value;
        const termType = document.getElementById('termType').value;
        const paymentAmount = document.getElementById('monthlyPayment').textContent;
        const totalInterest = document.getElementById('totalInterest').textContent;

        const shareText = `Loan Calculator Results:
💰 Loan Amount: $${Number(loanAmount).toLocaleString()}
📈 Interest Rate: ${interestRate}%
⏱️ Term: ${loanTerm} ${termType}
💳 Payment: ${paymentAmount}
📊 Total Interest: ${totalInterest}

Calculate your loan at: ${window.location.href}`;

        if (navigator.share) {
            // Use native sharing if available
            navigator.share({
                title: 'Loan Calculator Results',
                text: shareText,
                url: window.location.href
            }).catch(err => {
                console.log('Error sharing:', err);
                this.fallbackShare(shareText);
            });
        } else {
            this.fallbackShare(shareText);
        }
    }

    fallbackShare(text) {
        // Copy to clipboard
        navigator.clipboard.writeText(text).then(() => {
            this.showSuccess('Results copied to clipboard!');
        }).catch(() => {
            // Manual copy fallback
            const textArea = document.createElement('textarea');
            textArea.value = text;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            this.showSuccess('Results copied to clipboard!');
        });
    }

    downloadCSV() {
        if (this.amortizationData.length === 0) {
            this.showError('No data to download. Please calculate first.');
            return;
        }

        const headers = ['Payment #', 'Date', 'Payment', 'Principal', 'Interest', 'Balance'];
        const csvContent = [
            headers.join(','),
            ...this.amortizationData.map(payment => [
                payment.paymentNumber,
                payment.date.toLocaleDateString(),
                payment.payment.toFixed(2),
                payment.principal.toFixed(2),
                payment.interest.toFixed(2),
                payment.balance.toFixed(2)
            ].join(','))
        ].join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'loan_amortization_schedule.csv';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);

        this.showSuccess('Amortization schedule downloaded!');
    }

    showError(message) {
        this.showAlert(message, 'danger');
    }

    showSuccess(message) {
        this.showAlert(message, 'success');
    }

    showAlert(message, type) {
        // Remove existing alerts
        const existingAlerts = document.querySelectorAll('.alert-custom');
        existingAlerts.forEach(alert => alert.remove());

        // Create new alert
        const alert = document.createElement('div');
        alert.className = `alert alert-${type} alert-dismissible fade show alert-custom position-fixed`;
        alert.style.cssText = 'top: 20px; right: 20px; z-index: 1050; min-width: 300px;';
        alert.innerHTML = `
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;

        document.body.appendChild(alert);

        // Auto-remove after 5 seconds
        setTimeout(() => {
            if (alert.parentNode) {
                alert.remove();
            }
        }, 5000);
    }
}

// Utility functions for additional features
class LoanUtils {
    static calculateExtraPaymentSavings(principal, rate, term, extraPayment) {
        // Calculate savings from extra payments
        const monthlyRate = rate / 100 / 12;
        const totalPayments = term * 12;
        
        // Regular payment
        const regularPayment = principal * 
            (monthlyRate * Math.pow(1 + monthlyRate, totalPayments)) / 
            (Math.pow(1 + monthlyRate, totalPayments) - 1);
        
        // Calculate payoff time with extra payment
        let balance = principal;
        let month = 0;
        let totalInterestWithExtra = 0;
        
        while (balance > 0.01 && month < totalPayments) {
            month++;
            const interestPayment = balance * monthlyRate;
            const principalPayment = Math.min(regularPayment + extraPayment - interestPayment, balance);
            
            totalInterestWithExtra += interestPayment;
            balance -= principalPayment;
        }
        
        const totalInterestRegular = (regularPayment * totalPayments) - principal;
        const interestSavings = totalInterestRegular - totalInterestWithExtra;
        const timeSavings = totalPayments - month;
        
        return {
            interestSavings,
            timeSavings,
            newPayoffTime: month
        };
    }

    static compareFrequencies(principal, rate, termYears) {
        const scenarios = ['monthly', 'biweekly', 'weekly'];
        const results = {};
        
        scenarios.forEach(frequency => {
            const calculator = new LoanCalculator();
            const paymentsPerYear = calculator.getPaymentsPerYear(frequency);
            const totalPayments = termYears * paymentsPerYear;
            const periodicRate = (rate / 100) / paymentsPerYear;
            
            const payment = principal * 
                (periodicRate * Math.pow(1 + periodicRate, totalPayments)) / 
                (Math.pow(1 + periodicRate, totalPayments) - 1);
            
            const totalPaid = payment * totalPayments;
            const totalInterest = totalPaid - principal;
            
            results[frequency] = {
                payment,
                totalPaid,
                totalInterest,
                totalPayments
            };
        });
        
        return results;
    }
}

// Initialize calculator when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new LoanCalculator();
    
    // Add keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.ctrlKey || e.metaKey) {
            switch (e.key) {
                case 'Enter':
                    e.preventDefault();
                    document.getElementById('loanForm').dispatchEvent(new Event('submit'));
                    break;
                case 'r':
                    e.preventDefault();
                    document.getElementById('resetBtn').click();
                    break;
            }
        }
    });
});

// Service Worker registration for PWA functionality (optional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}