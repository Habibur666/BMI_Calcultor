// DOM Elements
        const metricBtn = document.getElementById('metric-btn');
        const imperialBtn = document.getElementById('imperial-btn');
        const metricInputs = document.getElementById('metric-inputs');
        const imperialInputs = document.getElementById('imperial-inputs');
        const calculateBtn = document.getElementById('calculate-btn');
        const resultDiv = document.getElementById('result');
        const bmiValue = document.getElementById('bmi-value');
        const bmiCategory = document.getElementById('bmi-category');
        const bmiPointer = document.getElementById('bmi-pointer');
        const bmiInfo = document.getElementById('bmi-info');
        
        // Unit toggle
        metricBtn.addEventListener('click', () => {
            metricBtn.classList.add('active');
            imperialBtn.classList.remove('active');
            metricInputs.style.display = 'block';
            imperialInputs.style.display = 'none';
            clearResults();
        });
        
        imperialBtn.addEventListener('click', () => {
            imperialBtn.classList.add('active');
            metricBtn.classList.remove('active');
            imperialInputs.style.display = 'block';
            metricInputs.style.display = 'none';
            clearResults();
        });
        
        // Calculate BMI
        calculateBtn.addEventListener('click', () => {
            let weight, height, bmi;
            
            if (metricBtn.classList.contains('active')) {
                // Metric calculation
                weight = parseFloat(document.getElementById('weight').value);
                height = parseFloat(document.getElementById('height').value) / 100; // Convert cm to m
                
                if (!weight || !height || weight <= 0 || height <= 0) {
                    alert('Please enter valid weight and height values.');
                    return;
                }
                
                bmi = weight / (height * height);
            } else {
                // Imperial calculation
                weight = parseFloat(document.getElementById('weight-lbs').value);
                const feet = parseFloat(document.getElementById('height-ft').value);
                const inches = parseFloat(document.getElementById('height-in').value) || 0;
                
                if (!weight || !feet || weight <= 0 || feet <= 0) {
                    alert('Please enter valid weight and height values.');
                    return;
                }
                
                height = (feet * 12 + inches) * 0.0254; // Convert to meters
                bmi = (weight * 0.453592) / (height * height); // Convert lbs to kg and calculate
            }
            
            // Round to one decimal place
            bmi = Math.round(bmi * 10) / 10;
            
            // Display results
            displayResults(bmi);
        });
        
        function displayResults(bmi) {
            // Show result section
            resultDiv.style.display = 'block';
            
            // Update BMI value
            bmiValue.textContent = bmi;
            
            // Determine category and set color
            let category, color, info;
            
            if (bmi < 18.5) {
                category = 'Underweight';
                color = '#4CAF50';
                info = 'You may need to gain weight. Consult with a healthcare provider for guidance.';
            } else if (bmi >= 18.5 && bmi < 25) {
                category = 'Normal weight';
                color = '#8BC34A';
                info = 'Keep up the good work! Maintain a balanced diet and regular exercise.';
            } else if (bmi >= 25 && bmi < 30) {
                category = 'Overweight';
                color = '#FFC107';
                info = 'Consider making lifestyle changes to reach a healthier weight.';
            } else {
                category = 'Obese';
                color = '#F44336';
                info = 'Consult with a healthcare provider for weight management strategies.';
            }
            
            // Update category and info
            bmiCategory.textContent = category;
            bmiCategory.style.color = color;
            bmiValue.style.color = color;
            bmiInfo.textContent = info;
            
            // Position pointer on scale
            // Scale from 15 to 40 (BMI range we're displaying)
            let position = ((bmi - 15) / 25) * 100;
            if (position < 0) position = 0;
            if (position > 100) position = 100;
            
            bmiPointer.style.left = `${position}%`;
        }
        
        function clearResults() {
            resultDiv.style.display = 'none';
            document.getElementById('weight').value = '';
            document.getElementById('height').value = '';
            document.getElementById('weight-lbs').value = '';
            document.getElementById('height-ft').value = '';
            document.getElementById('height-in').value = '';
        }
        
        // Allow Enter key to calculate
        document.addEventListener('keypress', function(event) {
            if (event.key === 'Enter') {
                calculateBtn.click();
            }
        });