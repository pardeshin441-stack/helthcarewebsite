import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Heart, User, Scale, Activity, Clock, AlertTriangle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface HealthData {
  name: string;
  age: string;
  gender: string;
  height: string;
  weight: string;
  diseases: string[];
  symptoms: string;
  symptomDuration: string;
}

const commonDiseases = [
  'Diabetes',
  'High Blood Pressure',
  'Thyroid',
  'Heart Disease',
  'Asthma',
  'Arthritis',
  'Depression',
  'Anxiety'
];

const HealthForm = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState<HealthData>({
    name: '',
    age: '',
    gender: '',
    height: '',
    weight: '',
    diseases: [],
    symptoms: '',
    symptomDuration: ''
  });

  const [showResults, setShowResults] = useState(false);

  const calculateBMI = () => {
    const heightM = parseFloat(formData.height) / 100;
    const weightKg = parseFloat(formData.weight);
    return (weightKg / (heightM * heightM)).toFixed(1);
  };

  const getBMICategory = (bmi: number) => {
    if (bmi < 18.5) return { category: 'Underweight', color: 'text-blue-600', advice: 'Consider gaining healthy weight' };
    if (bmi < 25) return { category: 'Normal', color: 'text-secondary', advice: 'Maintain your healthy weight' };
    if (bmi < 30) return { category: 'Overweight', color: 'text-yellow-600', advice: 'Consider healthy weight loss' };
    return { category: 'Obese', color: 'text-red-600', advice: 'Consult a doctor for weight management' };
  };

  const getPersonalizedAdvice = () => {
    const advice = [];
    
    // BMI-based advice
    const bmi = parseFloat(calculateBMI());
    const bmiInfo = getBMICategory(bmi);
    advice.push(`💪 Weight Management: ${bmiInfo.advice}`);

    // Disease-based advice
    if (formData.diseases.includes('Diabetes')) {
      advice.push('🍎 Diet: Focus on low-sugar, high-fiber foods. Monitor blood sugar regularly.');
    }
    if (formData.diseases.includes('High Blood Pressure')) {
      advice.push('🧂 Lifestyle: Reduce salt intake, exercise regularly, manage stress.');
    }
    if (formData.diseases.includes('Heart Disease')) {
      advice.push('❤️ Heart Care: Follow a heart-healthy diet, take prescribed medications, regular check-ups.');
    }

    // Symptom-based advice
    if (formData.symptoms.toLowerCase().includes('headache')) {
      advice.push('🧠 Headache Relief: Stay hydrated, get adequate sleep, manage stress. See a doctor if persistent.');
    }
    if (formData.symptoms.toLowerCase().includes('chest pain')) {
      advice.push('⚠️ Urgent: Chest pain requires immediate medical attention. Visit emergency room if severe.');
    }

    // General advice
    advice.push('🚰 Hydration: Drink 8-10 glasses of water daily');
    advice.push('🛌 Rest: Ensure 7-8 hours of quality sleep');
    advice.push('🏃‍♀️ Exercise: 30 minutes of moderate activity daily');

    return advice;
  };

  const handleDiseaseChange = (disease: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      diseases: checked 
        ? [...prev.diseases, disease]
        : prev.diseases.filter(d => d !== disease)
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.age || !formData.height || !formData.weight) {
      toast({
        title: "Please fill in all required fields",
        description: "We need basic information to provide personalized care advice.",
        variant: "destructive"
      });
      return;
    }
    setShowResults(true);
    toast({
      title: "Health Assessment Complete! 💚",
      description: "Your personalized care recommendations are ready.",
    });
  };

  const resetForm = () => {
    setFormData({
      name: '',
      age: '',
      gender: '',
      height: '',
      weight: '',
      diseases: [],
      symptoms: '',
      symptomDuration: ''
    });
    setShowResults(false);
  };

  if (showResults) {
    const bmi = calculateBMI();
    const bmiInfo = getBMICategory(parseFloat(bmi));
    const advice = getPersonalizedAdvice();

    return (
      <div className="space-y-6">
        <Card className="shadow-caring border-primary-soft bg-gradient-healing">
          <CardHeader className="text-center">
            <CardTitle className="font-poppins text-2xl text-primary flex items-center justify-center gap-2">
              <Heart className="h-6 w-6" />
              Your Health Assessment Results
            </CardTitle>
            <CardDescription className="text-lg">
              Hello {formData.name}, here's your personalized care guidance 💙
            </CardDescription>
          </CardHeader>
        </Card>

        <div className="grid md:grid-cols-2 gap-6">
          <Card className="shadow-gentle">
            <CardHeader>
              <CardTitle className="font-poppins flex items-center gap-2">
                <Scale className="h-5 w-5 text-primary" />
                Your BMI Analysis
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center space-y-2">
                <div className="text-3xl font-bold text-primary">{bmi}</div>
                <div className={`text-lg font-medium ${bmiInfo.color}`}>
                  {bmiInfo.category}
                </div>
                <p className="text-muted-foreground">{bmiInfo.advice}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-gentle">
            <CardHeader>
              <CardTitle className="font-poppins flex items-center gap-2">
                <Activity className="h-5 w-5 text-secondary" />
                Health Profile
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div><strong>Age:</strong> {formData.age} years</div>
              <div><strong>Gender:</strong> {formData.gender}</div>
              <div><strong>Height:</strong> {formData.height} cm</div>
              <div><strong>Weight:</strong> {formData.weight} kg</div>
              {formData.diseases.length > 0 && (
                <div><strong>Conditions:</strong> {formData.diseases.join(', ')}</div>
              )}
            </CardContent>
          </Card>
        </div>

        <Card className="shadow-caring">
          <CardHeader>
            <CardTitle className="font-poppins text-xl text-secondary flex items-center gap-2">
              <Heart className="h-5 w-5" />
              Your Personalized Care Recommendations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {advice.map((item, index) => (
                <div key={index} className="p-4 bg-secondary-soft rounded-lg border-l-4 border-secondary">
                  <p className="text-sm leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {(formData.symptoms.toLowerCase().includes('chest pain') || 
          formData.symptomDuration.includes('week') || 
          formData.symptomDuration.includes('month')) && (
          <Card className="shadow-warm border-red-200 bg-red-50">
            <CardHeader>
              <CardTitle className="font-poppins text-red-700 flex items-center gap-2">
                <AlertTriangle className="h-5 w-5" />
                When to See a Doctor
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-red-600">
                Based on your symptoms, we recommend consulting with a healthcare professional soon. 
                Your health is important, and getting proper medical advice is always the best approach.
              </p>
            </CardContent>
          </Card>
        )}

        <div className="text-center">
          <Button onClick={resetForm} variant="outline" className="w-full md:w-auto">
            Take Another Assessment
          </Button>
        </div>
      </div>
    );
  }

  return (
    <Card className="shadow-caring border-primary-soft">
      <CardHeader className="text-center bg-gradient-healing">
        <CardTitle className="font-poppins text-2xl text-primary flex items-center justify-center gap-2">
          <Heart className="h-6 w-6" />
          Health Assessment
        </CardTitle>
        <CardDescription className="text-lg">
          Let's understand your health better so we can provide personalized care guidance 💙
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6 p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Personal Information */}
          <div className="space-y-4">
            <h3 className="font-poppins text-lg font-medium flex items-center gap-2">
              <User className="h-5 w-5 text-primary" />
              Tell us about yourself
            </h3>
            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="Enter your name"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="age">Age *</Label>
                <Input
                  id="age"
                  type="number"
                  value={formData.age}
                  onChange={(e) => setFormData(prev => ({ ...prev, age: e.target.value }))}
                  placeholder="Your age"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="gender">Gender</Label>
                <Select value={formData.gender} onValueChange={(value) => setFormData(prev => ({ ...prev, gender: value }))}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select gender" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Physical Measurements */}
          <div className="space-y-4">
            <h3 className="font-poppins text-lg font-medium flex items-center gap-2">
              <Scale className="h-5 w-5 text-secondary" />
              Physical Measurements
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="height">Height (cm) *</Label>
                <Input
                  id="height"
                  type="number"
                  value={formData.height}
                  onChange={(e) => setFormData(prev => ({ ...prev, height: e.target.value }))}
                  placeholder="e.g., 170"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="weight">Weight (kg) *</Label>
                <Input
                  id="weight"
                  type="number"
                  value={formData.weight}
                  onChange={(e) => setFormData(prev => ({ ...prev, weight: e.target.value }))}
                  placeholder="e.g., 65"
                  className="mt-1"
                />
              </div>
            </div>
          </div>

          {/* Medical History */}
          <div className="space-y-4">
            <h3 className="font-poppins text-lg font-medium flex items-center gap-2">
              <Activity className="h-5 w-5 text-accent-warm" />
              Medical History
            </h3>
            <div>
              <Label>Do you have any of these conditions? (Select all that apply)</Label>
              <div className="grid md:grid-cols-2 gap-3 mt-2">
                {commonDiseases.map((disease) => (
                  <div key={disease} className="flex items-center space-x-2">
                    <Checkbox
                      id={disease}
                      checked={formData.diseases.includes(disease)}
                      onCheckedChange={(checked) => handleDiseaseChange(disease, checked as boolean)}
                    />
                    <Label htmlFor={disease} className="text-sm">{disease}</Label>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Current Symptoms */}
          <div className="space-y-4">
            <h3 className="font-poppins text-lg font-medium flex items-center gap-2">
              <Clock className="h-5 w-5 text-accent-warm" />
              Current Symptoms
            </h3>
            <div>
              <Label htmlFor="symptoms">What symptoms are you experiencing?</Label>
              <Textarea
                id="symptoms"
                value={formData.symptoms}
                onChange={(e) => setFormData(prev => ({ ...prev, symptoms: e.target.value }))}
                placeholder="Describe any symptoms you're having (e.g., headache, fatigue, pain...)"
                className="mt-1"
                rows={3}
              />
            </div>
            <div>
              <Label htmlFor="duration">How long have you had these symptoms?</Label>
              <Select value={formData.symptomDuration} onValueChange={(value) => setFormData(prev => ({ ...prev, symptomDuration: value }))}>
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Select duration" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1-2 days">1-2 days</SelectItem>
                  <SelectItem value="3-7 days">3-7 days</SelectItem>
                  <SelectItem value="1-2 weeks">1-2 weeks</SelectItem>
                  <SelectItem value="1 month+">1 month or more</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Button type="submit" className="w-full bg-gradient-trust hover:opacity-90 shadow-gentle">
            Get My Personalized Care Recommendations 💙
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default HealthForm;