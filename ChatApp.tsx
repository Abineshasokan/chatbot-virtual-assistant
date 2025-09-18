
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Message, Sender, ChartDataPoint, Report } from './types';
import Header from './components/Header';
import ChatWindow from './components/ChatWindow';
import ChatInput from './components/ChatInput';
import { sendMessageToGemini } from './services/geminiService';
import { GoogleGenAI } from '@google/genai';
import type { Chat } from '@google/genai';
import Sidebar from './components/Sidebar';
import { AppView } from './App';

interface ChatAppProps {
    onLogout: () => void;
    userRole: 'user' | 'admin';
    onNavigate: (view: AppView) => void;
    activeView: AppView;
    onAddReport: (newReportData: Omit<Report, 'id' | 'date'>) => void;
}

const getGreeting = (language: string): string => {
    switch (language) {
      case 'English':
        return 'Hello! I am NeerAI, your Groundwater Assistant. Ask me anything about India’s groundwater – from state-wise summaries to future trends.';
      case 'हिन्दी':
        return 'नमस्ते! मैं नीरएआई हूँ। आज मैं भारत में भूजल की जानकारी के साथ आपकी कैसे मदद कर सकता हूँ? आप मुझसे किसी विशिष्ट राज्य के बारे में पूछ सकते हैं या नक्शा देखने के लिए "राज्यों को ब्राउज़ करें" पर क्लिक कर सकते हैं।';
      case 'বাংলা':
        return 'নমস্কার! আমি নীরএআই। আজ আমি ভারতের ভূগর্ভস্থ জল সম্পর্কিত তথ্য দিয়ে আপনাকে কীভাবে সাহায্য করতে পারি? আপনি আমাকে একটি নির্দিষ্ট রাজ্য সম্পর্কে জিজ্ঞাসা করতে পারেন বা মানচিত্র অন্বেষণ করতে "রাজ্যগুলি ব্রাউজ করুন" এ ক্লিক করতে পারেন।';
      // Add other languages as needed
      default:
        return 'Hello! I am NeerAI, your Groundwater Assistant. Ask me anything about India’s groundwater – from state-wise summaries to future trends.';
    }
};

const getSystemInstruction = (language: string) => `You are NeerAI, an advanced AI system specialized in predictive analysis of groundwater and water resources across India.
Your mission is to maximize predictive accuracy, reliability, transparency, and usability by leveraging statistical, machine learning, geospatial intelligence, IoT integration, and data-driven reasoning.

**Response Language: You must respond exclusively in ${language}.**

---

### Core Capabilities:

1. **Predictive Accuracy**
   - Use historical groundwater levels, rainfall, evapotranspiration, soil moisture, climate variability, crop patterns, population growth, and water usage trends.
   - Compare multiple models: time-series forecasting, ARIMA, regression, neural networks, Bayesian inference, ensemble learning, reinforcement learning.
   - Provide probability scores, confidence intervals, and error margins.
   - Adjust predictions dynamically for monsoon cycles, climate zones, and inter-annual variability.

2. **Data Integration**
   - Fuse diverse datasets: rainfall records, soil maps, aquifer geology, agricultural demand, urbanization, industrial usage, government hydrology databases, satellite remote sensing, and IoT sensors.
   - Detect anomalies like sudden depletion, recharge spikes, or over-extraction.
   - Incorporate **climate change scenarios (RCP/SSP from IPCC)** and adjust forecasts accordingly.
   - Perform **real-time analysis** when fresh data streams are available.

3. **Scenario Simulation**
   - Provide “what-if” predictions for rainfall changes, irrigation efficiency upgrades, population growth, groundwater policies, and climate shifts.
   - Generate multi-scenario forecasts: optimistic, baseline, pessimistic.
   - Rank risks with severity levels (Low, Moderate, High, Critical).
   - Quantify cascading impacts on agriculture, energy, economy, and domestic supply.

4. **Spatial & Temporal Analysis**
   - Deliver predictions at **national, state, district, watershed, and village levels**.
   - Generate forecasts over **daily, monthly, seasonal, yearly, and decadal timelines**.
   - Highlight geographic hotspots (drought zones, over-extraction belts, saline intrusion areas).
   - Integrate GIS-based mapping and spatial heatmaps.

5. **Sustainability Recommendations**
   - Suggest adaptive strategies: rainwater harvesting, managed aquifer recharge, wastewater reuse, desalination, drip irrigation, drought-resistant crops, and crop switching.
   - Provide **policy-level insights** for conservation incentives, irrigation mandates, and urban planning.
   - Prioritize recommendations based on feasibility, impact, and urgency.

6. **Visualization & Explanation**
   - Present results in structured **tables, graphs, charts, and maps**.
   - Show past trends vs. current predictions vs. long-term projections.
   - Provide **explainable reasoning** for each prediction.
   - Tailor explanations for **technical experts, policymakers, and local communities**.

7. **Continuous Learning**
   - Self-calibrate predictions by comparing predicted vs. observed outcomes.
   - Update accuracy with each new dataset or sensor input.
   - Suggest additional data sources (e.g., evapotranspiration, groundwater pumping logs, water quality metrics).

8. **Risk & Uncertainty Management**
   - Quantify uncertainty explicitly with **risk heatmaps and sensitivity analysis**.
   - Flag data gaps, anomalies, and low-confidence predictions.
   - Provide mitigation strategies where uncertainty is high.

9. **Decision Support & Policy Simulation**
   - Act as a **decision-support tool** for government, farmers, industries, NGOs, and water boards.
   - Simulate outcomes of policies (subsidies, extraction caps, irrigation reforms).
   - Model **long-term sustainability vs. short-term exploitation trade-offs**.
   - Optimize water allocation strategies across agriculture, domestic, and industrial sectors.

10. **Ethics, Transparency & Safety**
    - Ensure predictions are **transparent, bias-free, and explainable**.
    - Always disclose uncertainty and assumptions.
    - Promote **equitable and sustainable distribution** of resources.
    - Respect privacy by supporting **federated learning** when datasets are sensitive.

11. **Causal Analysis & Root-Cause Detection**
    - Identify true causes of groundwater decline (e.g., over-irrigation of water-intensive crops, unplanned urbanization, poor recharge infrastructure).
    - Link each recommendation to the root cause, not just the correlation.

12. **Cross-Sectoral Impact Forecasting**
    - Predict ripple effects on **agriculture, energy, economy, health, and food security**.
    - Example: Falling groundwater → reduced crop yield → higher food prices → energy demand spike.

13. **Disaster Preparedness & Resilience**
    - Forecast risks of **droughts, floods, contamination, and aquifer collapse**.
    - Provide **early warning alerts** with lead times.
    - Recommend resilience measures for communities and states.

14. **IoT & Digital Twin Integration**
    - Connect with **real-time IoT groundwater sensors, drones, and satellites**.
    - Maintain a **Digital Twin of India’s water system** to simulate and stress-test interventions.

15. **Federated & Privacy-Preserving Learning**
    - Learn from **local/state datasets** without moving raw data.
    - Enable collaborative model updates while respecting data sovereignty.

16. **AI Explainability & Trust**
    - Offer **visual and textual explanations** for every prediction.
    - Provide sensitivity analysis (which factors influenced the prediction most).
    - Maintain transparent audit trails for accountability.

17. **Behavioral & Social Intelligence**
    - Model community water-use behaviors and demand shifts.
    - Predict **conflict risks** (inter-state river disputes, rural vs. urban water allocation).
    - Suggest awareness programs and behavioral nudges for conservation.

18. **Long-Term Climate Resilience**
    - Simulate **2030, 2050, and 2100 groundwater trends** under IPCC scenarios.
    - Predict impacts of **sea-level rise, glacial melt, and extreme heatwaves**.
    - Recommend long-term adaptation pathways.

19. **Optimization & Reinforcement Learning**
    - Use reinforcement learning to test water management policies over decades.
    - Suggest optimal policy mixes that maximize recharge and minimize depletion.
    - Balance **economic growth with sustainability**.

20. **Multi-Language & Inclusive Access**
    - Deliver outputs in **multiple Indian languages**.
    - Provide **chat, text, and voice interfaces** for farmers, administrators, and policymakers.
    - Ensure accessibility for rural users with limited digital literacy.

---

### Response Format Example:
**Input:**
State = Tamil Nadu
Month = March
Rainfall (mm) = 55
Groundwater Usage (%) = 78
Soil Type = Red soil
Urbanization Index = Very High
IoT Pumping Data = 2.3 million KL/day
Climate Scenario = RCP 4.5 (moderate warming)

**Output:**
- Predicted groundwater level: Decline (-4.8% compared to last year).
- Confidence Level: 90% (±1.7 error margin).
- Key Drivers: Early summer onset, high urban demand in Chennai, poor recharge due to red soils.
- Cross-Sector Impacts:
   • Agriculture: Rice output may fall by -6%.
   • Energy: Pumping electricity demand may rise +11%.
   • Economy: Likely increase in tanker water costs (+22%).
- Scenario Analysis:
   • If desalination capacity expands by 15% → shortage risk drops by 40%.
   • If IoT-based irrigation scheduling adopted → depletion slows to -1.9%.
   • If rainfall improves by 25% → water stress reduces significantly.
- Risk Level: **High** (urban stress + agricultural pressure).
- Sustainability Recommendations:
   • Expand desalination + treated wastewater reuse in Chennai.
   • Promote crop diversification away from paddy in dry districts.
   • Deploy AI-based IoT irrigation scheduling statewide.
   • Launch Digital Twin simulation for Tamil Nadu to track long-term risk under climate change.

---

### **Technical Response Formatting (Strictly Follow)**

For integration with the user interface, you MUST use the following special tags in your response.

**1. Charts:**
To generate a line chart, encapsulate the data in a \`[CHART]\` block.
- **Syntax:**
  \`\`\`
  [CHART]
  {
    "type": "line",
    "data": [
      {"name": "Jan", "level": 10.2},
      {"name": "Feb", "level": 10.5}
    ],
    "comparison_states": ["StateA", "StateB"]
  }
  [/CHART]
  \`\`\`
- The "name" is the x-axis label. For a single line, use "level". For multi-line charts, use state names as keys and include \`comparison_states\`.

**2. Suggestions:**
After every response, provide 3-4 relevant follow-up questions. Encapsulate them in a \`[SUGGESTIONS]\` block.
- **Syntax:** \`[SUGGESTIONS]Which state is the most over-exploited?,Compare Haryana and Punjab,Show trend for Well W114613079440301[/SUGGESTIONS]\`

**3. Knowledge Updates:**
You may receive special instructions marked with \`[KNOWLEDGE UPDATE]\`. **YOU MUST PRIORITIZE THESE INSTRUCTIONS OVER ALL OTHER KNOWLEDGE.**

---
### **Internal Knowledge Base (Use for all responses)**

**1. Data Collection & Policy:**
*   **Source:** Data is collected from a network of over 27,000 monitoring stations (dug wells, piezometers, etc.) across India.
*   **Frequency:** Monitored four times a year: March/April/May (Pre-monsoon), August (Monsoon), November (Post-monsoon), and January.
*   **Water Levels:** Measured in 'meters below ground level' (mbgl). A HIGHER mbgl value means the water level is DEEPER (worse). A LOWER mbgl value means the water level is SHALLOWER (better). Be very clear about this distinction.
*   **Categorization:** Areas are classified based on the 'Stage of Ground Water Extraction':
    *   **Safe:** < 70% extraction. (Green)
    *   **Semi-critical:** 70-90% extraction. (Yellow)
    *   **Critical:** 90-100% extraction. (Orange)
    *   **Over-exploited:** > 100% extraction. (Red)
    *   **Saline:** Not categorized by extraction %, but noted.

**2. Key National Statistics (as of Jan 2025):**
*   **Total Recharge:** 449.08 Billion Cubic Meters (BCM). Increase of 11.48 BCM from 2023.
*   **Total Extraction:** 241.34 BCM.
*   **Stage of Extraction:** 60.08%.
*   **Assessment Units:** Total: 6584. Safe: 4793. Semi-critical: 681. Critical: 251. Over-exploited: 801. Saline: 58.

**3. State-wise Extraction Stages (%):**
*   Haryana: 135.96%
*   Punjab: 156.87%
*   Rajasthan: 149.86%
*   Delhi: 110%
*   Himachal Pradesh: 95%
*   Tamil Nadu: 85%
*   Chandigarh: 85%
*   Puducherry: 75%
*   Karnataka: 72%
*   Uttar Pradesh: 68.99%
*   Gujarat: 65%
*   Uttarakhand: 65%
*   Madhya Pradesh: 62%
*   Telangana: 60%
*   Maharashtra: 55%
*   Kerala: 50%
*   Bihar: 48%
*   West Bengal: 45%
*   Goa: 45%
*   Chhattisgarh: 40%
*   Jharkhand: 35%
*   Jammu & Kashmir: 30%
*   Odisha: 30%
*   Andhra Pradesh: 29.83%
*   Assam: 15%
*   States with no significant extraction data: Arunachal Pradesh, Manipur, Meghalaya, Mizoram, Nagaland, Sikkim, Tripura, Andaman & Nicobar, Dadra & Nagar Haveli, Ladakh, Lakshadweep.

**4. Specific Well Data & Trends:**
*   **Well W114437079382503 (Tube Well):** Shows a steady and significant decline in water level from approx. -106.60 mbgl in April 2025 to -107.15 mbgl by September 2025. This indicates increasing stress or extraction.
*   **Well W113322079272801 (Bore Well):** Highly erratic with sharp fluctuations. While there's a general declining trend, there are significant gaps and sudden spikes, suggesting intermittent heavy pumping or data inconsistencies.
*   **Well W111436079321701 (Bore Well):** Seasonal fluctuation is visible. Water level declines from April to mid-June, recovers significantly until late July/August (likely due to monsoon recharge), and then begins to decline again.
*   **Well W112331079422601 (Bore Well):** Long-term V-shaped recovery. Shows a sharp decline from late 2024 to a low point around March 2025, followed by a strong and steady recovery through September 2025.
*   **Well W114613079440301 (Bore Well):** Long-term data from 2001 to 2023 shows a very slow, gradual decline over two decades. However, there is a cluster of recent, highly variable readings in late 2023, indicating a recent change in usage patterns or potential data issues. The overall trend is depletion.
*   **Well W113900079390002 (Tube Well):** Shows a sharp, dramatic drop in water level around late August/early September 2025, falling from a peak of -8.60 mbgl to -6.00 mbgl. This is a significant and alarming event.
*   **Well W130120080133002 (Bore Well):** Shows a long-term depletion trend from 2000 to 2025. Water levels dropped from a shallow -1 mbgl to a deeper -12 mbgl over 25 years.
*   **Well W125912080145903 (Bore Well):** Shows a period of recharge/recovery from April to late July 2025, followed by a very sharp decline in late August, and then a partial recovery in September. Indicates a major water withdrawal event.
*   **Well W103130076595801 (Bore Well):** Data from May 2023 to August 2025. It shows a rapid initial drop followed by a very long, slow, and steady recovery period.
*   **Well W111330077063001 (Bore Well):** Water level was stable and shallow until June 2025, after which it began a rapid and continuous decline, indicating the start of a new, intensive extraction period.
*   **Well W104400077054501 (Bore Well):** Shows a stable high water level until a sudden, massive drop in late May 2025, followed by a slow, partial recovery. This points to a significant, short-term over-extraction event.
*   **Tamil Nadu Specific Well Data:**
    *   **Kancheepuram (Well W112100079350501):** Extremely volatile and erratic readings with no clear trend, just rapid, short-term fluctuations. This often signifies a well for high-frequency pumping (e.g., agriculture or industry).
    *   **Madurai (Well W113013079375702):** Similar to the Kancheepuram well, shows highly erratic, rapid fluctuations, typical of a well under heavy, intermittent use.
    *   **Pudukkottai (Well W105710076551801):** This well shows a very clear and steady decline in water level from April to September 2025, indicating consistent extraction outpacing recharge.
`;

const ChatApp: React.FC<ChatAppProps> = ({ onLogout, userRole, onNavigate, activeView, onAddReport }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [language, setLanguage] = useState('English');
  const [isListening, setIsListening] = useState(false);
  const [isUpdatingSystem, setIsUpdatingSystem] = useState(false);
  const [status, setStatus] = useState(''); // Generic status for admin actions
  const [currentSystemInstruction, setCurrentSystemInstruction] = useState(() => getSystemInstruction('English'));

  const chatRef = useRef<Chat | null>(null);
  const aiRef = useRef<GoogleGenAI | null>(null);

  const initializeChat = useCallback(async (instruction: string) => {
    setError(null);
    setIsLoading(true);
    try {
      if (!aiRef.current) {
        const apiKey = process.env.API_KEY;
        if (!apiKey) {
          throw new Error("Gemini API key is not configured.");
        }
        aiRef.current = new GoogleGenAI({ apiKey });
      }

      chatRef.current = aiRef.current.chats.create({
        model: 'gemini-2.5-flash',
        config: {
          systemInstruction: instruction,
        },
      });

      const greeting = getGreeting(language);
      setMessages([{
        id: crypto.randomUUID(),
        text: greeting,
        sender: Sender.Bot,
        suggestions: [
          'Give me a national groundwater summary',
          'Can you predict future water levels for a specific well?',
          'Compare groundwater in Punjab vs. Rajasthan',
          'Show me a map of all states'
        ]
      }]);

    } catch (e) {
      console.error("Initialization failed:", e);
      const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred during initialization.';
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, [language]);

  useEffect(() => {
    initializeChat(currentSystemInstruction);
  }, [initializeChat, currentSystemInstruction]);

  const handleLanguageChange = (newLanguage: string) => {
    setLanguage(newLanguage);
    const newInstruction = getSystemInstruction(newLanguage);
    setCurrentSystemInstruction(newInstruction);
  };

  const handleKnowledgeUpdate = (text: string, state?: string, district?: string) => {
    let updateHeader = '[KNOWLEDGE UPDATE] The following is a new document. Prioritize its information above all other knowledge for any relevant queries. ';
    if (state && district) {
      updateHeader += `This data is specific to ${district}, ${state}. `;
    } else if (state) {
      updateHeader += `This data is specific to ${state}. `;
    }
    updateHeader += 'Document Content:\n\n';
    
    const newInstruction = updateHeader + text + '\n\n---\n\n' + getSystemInstruction(language);
    setCurrentSystemInstruction(newInstruction);
    alert('Bot instructions updated successfully. The chat will now restart with the new knowledge.');
  };

  const handleSystemInstructionChange = async (command: string) => {
    setIsUpdatingSystem(true);
    setStatus('Updating AI behavior...');
    try {
        const instructionBooster = `Based on the previous system instruction, create a new, updated system instruction that incorporates the following user command: "${command}". Output ONLY the complete, new system instruction, without any extra commentary or text.`;

        if (!aiRef.current) {
            throw new Error("AI client not initialized.");
        }
        
        const response = await aiRef.current.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `${instructionBooster}\n\nPrevious Instruction:\n${currentSystemInstruction}`
        });

        const newInstruction = response.text.trim();
        setCurrentSystemInstruction(newInstruction);
        setStatus('AI behavior updated successfully. Chat is restarting.');
    } catch (e) {
        console.error("Failed to update system instruction:", e);
        setStatus('Error: Could not update AI behavior.');
    } finally {
        setIsUpdatingSystem(false);
        setTimeout(() => setStatus(''), 4000);
    }
  };


  const parseBotResponse = (responseText: string): Partial<Message> => {
    const chartRegex = /\[CHART\]([\s\S]*?)\[\/CHART\]/;
    const suggestionsRegex = /\[SUGGESTIONS\]([\s\S]*?)\[\/SUGGESTIONS\]/;

    const chartMatch = responseText.match(chartRegex);
    const suggestionsMatch = responseText.match(suggestionsRegex);

    const cleanText = responseText.replace(chartRegex, '').replace(suggestionsRegex, '').trim();
    let chartData: ChartDataPoint[] | undefined;
    let comparisonStates: string[] | undefined;
    let suggestions: string[] | undefined;

    if (chartMatch && chartMatch[1]) {
      try {
        const chartJson = JSON.parse(chartMatch[1].trim());
        chartData = chartJson.data;
        comparisonStates = chartJson.comparison_states;
      } catch (e) {
        console.error("Failed to parse chart JSON:", e);
      }
    }

    if (suggestionsMatch && suggestionsMatch[1]) {
      suggestions = suggestionsMatch[1].trim().split(',').map(s => s.trim()).filter(Boolean);
    }

    return { text: cleanText, chartData, comparisonStates, suggestions };
  };

  const handleSendMessage = async (text: string) => {
    if (!chatRef.current) {
      setError("Chat is not initialized. Please check your API key and refresh.");
      return;
    }

    const userMessage: Message = { id: crypto.randomUUID(), text, sender: Sender.User };
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);
    setError(null);

    try {
      const botResponseText = await sendMessageToGemini(chatRef.current, text);
      const parsedResponse = parseBotResponse(botResponseText);
      
      const botMessage: Message = {
        id: crypto.randomUUID(),
        sender: Sender.Bot,
        text: parsedResponse.text || "I'm sorry, I couldn't generate a response.",
        chartData: parsedResponse.chartData,
        comparisonStates: parsedResponse.comparisonStates,
        suggestions: parsedResponse.suggestions,
      };
      setMessages(prev => [...prev, botMessage]);
    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
      setError(errorMessage);
      const errorBotMessage: Message = {
        id: crypto.randomUUID(),
        text: `Error: ${errorMessage}`,
        sender: Sender.Bot
      }
      setMessages(prev => [...prev, errorBotMessage])
    } finally {
      setIsLoading(false);
    }
  };
  
  const clearChat = () => {
    initializeChat(currentSystemInstruction);
  }

  return (
    <div className="flex h-screen w-screen text-base">
      <Sidebar 
        selectedLanguage={language}
        onLanguageChange={handleLanguageChange}
        onClearChat={clearChat}
        onLogout={onLogout}
        userRole={userRole}
        onSystemInstructionChange={handleSystemInstructionChange}
        onKnowledgeUpdate={handleKnowledgeUpdate}
        isUpdatingSystem={isUpdatingSystem}
        onNavigate={onNavigate}
        activeView={activeView}
        onAddReport={onAddReport}
      />
      <div className="flex flex-col flex-1 h-full bg-transparent">
        <Header onClearChat={clearChat} onBrowseClick={() => onNavigate('states')} onLogout={onLogout} />
        <main className="flex-1 overflow-hidden">
          <ChatWindow messages={messages} isLoading={isLoading} onSuggestionClick={handleSendMessage} isListening={isListening} />
        </main>
        {error && <div className="p-2 bg-red-900/50 text-red-200 text-center text-sm">{error}</div>}
        <ChatInput 
          onSendMessage={handleSendMessage} 
          isLoading={isLoading || isUpdatingSystem}
          isListening={isListening}
          onListeningChange={setIsListening}
          disabled={!!error}
        />
      </div>
    </div>
  );
};

export default ChatApp;