import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { type, profile, skills, scores } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    let systemPrompt = "";
    let userPrompt = "";

    if (type === "courses") {
      systemPrompt = `You are a career counselor AI that recommends courses based on user skills and interests. 
      Always respond with valid JSON array containing exactly 5 course recommendations.
      Each course should have: name, provider, duration, level, description, relevance (why it matches), and url (realistic course platform URL).`;
      
      userPrompt = `Based on this user profile:
      - Skills: ${skills?.join(", ") || "Not specified"}
      - Career Interests: ${profile?.career_interests?.join(", ") || "Not specified"}
      - Stream: ${profile?.stream || "Not specified"}
      - Year of Study: ${profile?.year_of_study || "Not specified"}
      
      Recommend 5 relevant online courses that would help them advance their career. 
      Return ONLY a JSON array, no additional text.`;
    } else if (type === "colleges") {
      systemPrompt = `You are an education counselor AI that recommends colleges based on user profile and career goals.
      Always respond with valid JSON array containing exactly 5 college recommendations.
      Each college should have: name, location, programs (array of relevant programs), ranking, description, and website (realistic URL).`;
      
      userPrompt = `Based on this user profile:
      - Current College: ${profile?.college || "Not specified"}
      - Stream: ${profile?.stream || "Not specified"}
      - CGPA: ${profile?.cgpa || "Not specified"}
      - Career Interests: ${profile?.career_interests?.join(", ") || "Not specified"}
      - Skills: ${skills?.join(", ") || "Not specified"}
      
      Recommend 5 colleges or universities for higher studies that would be a good fit. 
      Consider both Indian and international options.
      Return ONLY a JSON array, no additional text.`;
    } else if (type === "careers") {
      systemPrompt = `You are a career counselor AI that provides career recommendations based on assessment scores.
      Always respond with valid JSON array containing exactly 5 career recommendations.
      Each career should have: title, description, matchScore (0-100), skills (required skills array), salary (expected salary range), growth (growth potential description).`;
      
      userPrompt = `Based on these assessment scores:
      ${Object.entries(scores || {}).map(([key, value]) => `- ${key}: ${value}/25`).join("\n")}
      
      And this profile:
      - Stream: ${profile?.stream || "Not specified"}
      - Skills: ${skills?.join(", ") || "Not specified"}
      
      Recommend 5 career paths that best match these scores and profile.
      Return ONLY a JSON array, no additional text.`;
    }

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limit exceeded. Please try again later." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "AI credits exhausted. Please add funds." }), {
          status: 402,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      throw new Error("AI gateway error");
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;

    // Parse JSON from the response
    let recommendations;
    try {
      // Try to extract JSON from the response
      const jsonMatch = content.match(/\[[\s\S]*\]/);
      if (jsonMatch) {
        recommendations = JSON.parse(jsonMatch[0]);
      } else {
        recommendations = JSON.parse(content);
      }
    } catch (parseError) {
      console.error("Failed to parse AI response:", content);
      throw new Error("Failed to parse recommendations");
    }

    return new Response(JSON.stringify({ recommendations }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("Recommendations error:", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
