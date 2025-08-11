# Financial Loan Calculator Widget

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg?style=flat-square)](LICENSE)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-f7df1e.svg?style=flat-square&logo=javascript&logoColor=000)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-blueviolet.svg?style=flat-square&logo=bootstrap&logoColor=fff)
![Status](https://img.shields.io/badge/Status-Stable-brightgreen.svg?style=flat-square)
![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg?style=flat-square)
![Mobile Friendly](https://img.shields.io/badge/Mobile-Friendly-1da1f2.svg?style=flat-square)

A comprehensive, responsive loan calculator built with JavaScript and Bootstrap that provides detailed loan calculations and amortization schedules.

![Calculator](images/image1.png)

## Features

### 🧮 Loan Calculations
- **Monthly Payment Calculation**: Uses standard amortization formula
- **Multiple Payment Frequencies**: Monthly, bi-weekly, and weekly options
- **Flexible Terms**: Support for both year and month-based terms
- **Interest Calculations**: Accurate interest and principal breakdown

![Ouput Summary](images/image2.png)

### 📊 Amortization Schedule
- **Detailed Payment Schedule**: Complete breakdown of each payment
- **Principal vs Interest**: Visual breakdown of payment components
- **Balance Tracking**: Remaining balance after each payment
- **CSV Export**: Download complete amortization schedule

![Schedule](images/image3.png)

### 🎨 User Experience
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Bootstrap Integration**: Modern, professional UI components
- **Real-time Validation**: Instant feedback on form inputs
- **Accessibility**: WCAG compliant with proper ARIA labels
- **Print Support**: Optimized printing of results

### 🔧 Advanced Features
- **Share Results**: Native sharing API with clipboard fallback
- **Data Export**: CSV download of amortization schedule
- **Input Validation**: Comprehensive error checking and user guidance
- **Keyboard Shortcuts**: Ctrl+Enter to calculate, Ctrl+R to reset
- **Progressive Web App**: Service worker ready for offline functionality

## Usage

### Basic Calculation
1. Enter the loan amount (principal)
2. Set the annual interest rate (%)
3. Choose loan term (years or months)
4. Select payment frequency
5. Set the first payment date
6. Click "Calculate Payment"

### Understanding Results
- **Payment Amount**: Your regular payment based on frequency
- **Total Payments**: Total amount you'll pay over the loan term
- **Total Interest**: Total interest paid over the loan life
- **Payoff Date**: When the loan will be completely paid off

### Amortization Schedule
The detailed table shows:
- Payment number and date
- Payment amount (principal + interest)
- Principal portion of payment
- Interest portion of payment
- Remaining balance after payment

## Technical Implementation

### Loan Calculation Formula
The calculator uses the standard loan payment formula:

```
M = P × [r(1+r)^n] / [(1+r)^n - 1]
```

Where:
- **M** = Monthly payment
- **P** = Principal loan amount
- **r** = Periodic interest rate (annual rate ÷ payments per year)
- **n** = Total number of payments

### Payment Frequencies
- **Monthly**: 12 payments per year
- **Bi-weekly**: 26 payments per year
- **Weekly**: 52 payments per year

### Validation Rules
- **Loan Amount**: $1 - $10,000,000
- **Interest Rate**: 0% - 50%
- **Loan Term**: 1 - 50 years/months
- **Start Date**: Cannot be in the past

## Browser Support
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+
- Mobile browsers (iOS Safari, Chrome Mobile)

## File Structure
```
loancalcultor/
├── index.html          # Main HTML structure
├── styles.css          # Custom CSS styles
├── script.js           # JavaScript functionality
├── README.md           # Documentation
└── LICENSE             # MIT License
```

## Accessibility Features
- **Keyboard Navigation**: Full keyboard support
- **Screen Reader Support**: Proper ARIA labels and descriptions
- **High Contrast**: Support for high contrast mode
- **Reduced Motion**: Respects user motion preferences
- **Focus Management**: Clear focus indicators

## Responsive Breakpoints
- **Desktop**: 992px and above (full layout)
- **Tablet**: 768px - 991px (stacked layout)
- **Mobile**: Below 768px (optimized mobile view)

## Browser Features Used
- **Web Share API**: For native sharing on supported devices
- **Clipboard API**: For copying results to clipboard
- **Local Storage**: For saving user preferences (future enhancement)
- **Service Workers**: PWA functionality (optional)

## Security Considerations
- Client-side only calculations (no data transmission)
- Input sanitization and validation
- No external API dependencies for core functionality
- HTTPS recommended for Web Share API

## Performance Optimizations
- Minimal external dependencies
- Efficient DOM manipulation
- Lazy loading of amortization table
- CSS animations with reduced motion support
- Optimized for mobile performance

## Future Enhancements
- Extra payment calculations
- Loan comparison tools
- Payment frequency comparisons
- Tax and insurance calculations
- Historical rate data integration
- Multi-language support

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

The MIT License is a permissive license that allows you to:
- Use the software for any purpose
- Modify the software
- Distribute the software
- Use it commercially
- Sublicense it

The only requirement is that you include the original copyright and license notice in any copy of the software/source.

---

**Disclaimer**: This calculator provides estimates only. Actual loan terms may vary based on lender policies, credit score, and other factors. Always consult with a qualified financial advisor for personalized advice.