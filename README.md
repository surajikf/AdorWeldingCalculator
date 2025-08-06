# ADOR Welding Cost Calculator

A professional web application for calculating welding costs with precision and accuracy. Built with modern web technologies and featuring the ADOR Welding brand theme.

## 🌟 Features

### **Professional Design**
- **ADOR Brand Theme**: Blue and orange color scheme matching the ADOR Welding brand
- **Modern UI/UX**: Clean, professional interface with smooth animations
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Interactive Elements**: Card-based selection with hover effects and animations

### **Comprehensive Calculations**
- **6-Step Process**: From process selection to detailed cost analysis
- **Multiple Welding Processes**: GMAW, SMAW, SAW, TIG with specific efficiency factors
- **Material Selection**: Carbon Steel, Stainless Steel, Nickel Alloy, Aluminium Alloy
- **Joint Types**: Square Butt, Y Groove, Double Bevel Butt, Single Bevel Butt, V Groove
- **Real-time Validation**: Input validation with professional error messages

### **Advanced Features**
- **Cost Breakdown**: Material, Energy, and Labor costs with detailed analysis
- **Technical Analysis**: Heat input, material consumption, welding time calculations
- **Export Functionality**: Download results as CSV for record keeping
- **Progress Tracking**: Visual progress indicator through the calculation process

## 🚀 Live Demo

**[View Live Application](https://your-username.github.io/ador-welding-calculator/)**

## 📋 Calculation Methods

### **Efficiency Factor**
```
Efficiency Factor = Operating Efficiency × Arc Efficiency
```

### **Heat Input**
```
Heat Input (kJ/m) = (Voltage × Current × 60) / (Efficiency Factor × 1000)
```

### **Material Consumption**
```
Material Consumption (kg) = (Weld Area × Weld Length × Material Density) / 1,000,000
```

### **Welding Time**
```
Welding Time (hours) = Weld Length / (Welding Speed / 60)
```

### **Cost Calculations**
- **Material Cost**: Material Consumption × Cost per kg
- **Energy Cost**: (Heat Input × Weld Length × Energy Rate) / 3600
- **Labor Cost**: Welding Time × Labor Rate
- **Total Cost**: Material Cost + Energy Cost + Labor Cost

## 🛠️ Technologies Used

- **HTML5**: Semantic markup and modern structure
- **CSS3**: Advanced styling with CSS Grid, Flexbox, and animations
- **JavaScript (ES6+)**: Modern JavaScript with modular functions
- **Font Awesome**: Professional icons throughout the interface
- **Google Fonts**: Inter and Roboto for typography

## 📁 Project Structure

```
ador-welding-calculator/
├── index.html          # Main HTML file
├── styles.css          # CSS styles and animations
├── script.js           # JavaScript functionality
├── README.md           # Project documentation
└── .gitignore          # Git ignore file
```

## 🎯 How to Use

1. **Select Welding Process**: Choose from GMAW, SMAW, SAW, or TIG
2. **Choose Material**: Select appropriate material with auto-populated costs
3. **Enter Dimensions**: Input plate thickness, gap width, and reinforcement
4. **Configure Parameters**: Set voltage, current, speed, and weld length
5. **Define Costs**: Enter material cost, energy rate, and labor rate
6. **View Results**: Get comprehensive cost breakdown and technical analysis

## 🔧 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/ador-welding-calculator.git
   cd ador-welding-calculator
   ```

2. **Open in browser**
   ```bash
   # Simply open index.html in your web browser
   # Or use a local server:
   python -m http.server 8000
   # Then visit http://localhost:8000
   ```

## 📊 Supported Welding Processes

| Process | Operating Efficiency | Arc Efficiency | Description |
|---------|---------------------|----------------|-------------|
| GMAW | 98% | 85% | Gas Metal Arc Welding - High efficiency |
| SMAW | 95% | 75% | Shielded Metal Arc Welding - Versatile |
| SAW | 99% | 90% | Submerged Arc Welding - High deposition |
| TIG | 92% | 70% | Tungsten Inert Gas - High quality |

## 🏭 Supported Materials

| Material | Density (kg/m³) | Default Cost ($/kg) | Description |
|----------|-----------------|---------------------|-------------|
| Carbon Steel | 7,850 | $2.50 | Most common structural material |
| Stainless Steel | 8,000 | $8.00 | Corrosion resistant material |
| Nickel Alloy | 8,900 | $25.00 | High temperature resistance |
| Aluminium Alloy | 2,700 | $4.50 | Lightweight with good conductivity |

## 🎨 Design Features

- **Professional Color Scheme**: ADOR brand colors (Blue: #1e3a8a, Orange: #ff6b35)
- **Modern Typography**: Inter and Roboto fonts for readability
- **Smooth Animations**: CSS transitions and keyframe animations
- **Interactive Cards**: Hover effects and selection states
- **Progress Indicators**: Visual step-by-step progress tracking
- **Responsive Layout**: Mobile-first design approach

## 📱 Browser Compatibility

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**ADOR Welding Solutions**
- Professional welding cost analysis tools
- Contact: [Your Contact Information]

## 🙏 Acknowledgments

- ADOR Welding for the professional theme and branding
- Font Awesome for the comprehensive icon library
- Google Fonts for the modern typography
- The welding engineering community for calculation methodologies

---

**Built with ❤️ for the welding industry** 