import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Sunrise, Lightbulb } from 'lucide-react';

const healthTips = [
  "🌅 Start your day with a glass of warm water to kickstart your metabolism and hydrate your body after sleep.",
  "🧘‍♀️ Take 5 minutes each morning for deep breathing - it reduces stress and improves focus throughout the day.",
  "🥗 Add one colorful vegetable to each meal today - the more colors on your plate, the more nutrients you'll get!",
  "🚶‍♂️ Take a 10-minute walk after lunch - it aids digestion and boosts afternoon energy naturally.",
  "💤 Create a bedtime routine 30 minutes before sleep - dim lights, no screens, and gentle stretching for better rest.",
  "🫖 Swap one caffeinated drink for herbal tea - chamomile soothes, peppermint aids digestion, green tea provides antioxidants.",
  "📱 Practice the 20-20-20 rule: Every 20 minutes, look at something 20 feet away for 20 seconds to rest your eyes.",
  "🤗 Reach out to a friend or family member today - social connections are vital for mental and emotional health.",
  "🧴 Keep hand sanitizer nearby and wash your hands frequently - simple hygiene prevents many illnesses.",
  "🌞 Spend 10-15 minutes in natural sunlight daily for vitamin D and improved mood - even cloudy days help!"
];

const HealthTip = () => {
  const [currentTip, setCurrentTip] = useState('');

  useEffect(() => {
    // Get tip based on current date to ensure same tip throughout the day
    const today = new Date();
    const dayIndex = today.getDate() % healthTips.length;
    setCurrentTip(healthTips[dayIndex]);
  }, []);

  return (
    <Card className="shadow-warm border-accent bg-gradient-warm">
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <div className="bg-white p-2 rounded-full shadow-gentle">
            <Sunrise className="h-6 w-6 text-accent-warm" />
          </div>
          <div className="flex-1">
            <h3 className="font-poppins text-lg font-semibold text-foreground mb-2 flex items-center gap-2">
              <Lightbulb className="h-5 w-5" />
              Today's Health Tip
            </h3>
            <p className="text-foreground leading-relaxed">{currentTip}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default HealthTip;