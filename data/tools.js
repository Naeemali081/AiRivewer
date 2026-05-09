export const tools = [
  {
    id: 1,
    title: "ChatGPT",
    slug: "chatgpt-review",
    category: "General Assistant",
    rating: 4.9,
    description: "The most versatile AI assistant on the planet. From advanced reasoning (o3-pro) to real-time web browsing and image generation, ChatGPT remains the gold standard for all-in-one productivity.",
    image: "/chatgpt.png",
    tags: ["Versatile", "Images", "Code Execution"],
    pricing: "Free / $20 Plus",
    scoreBreakdown: {
      reasoning: 95,
      creativity: 90,
      speed: 85,
      value: 92
    },
    useCases: [
      "Software Development & Debugging",
      "Academic Research & Summarization",
      "Creative Writing & Brainstorming",
      "Daily Administrative Tasks"
    ],
    detailedSections: [
      {
        title: "The Evolution of GPT-o3-Pro",
        content: "OpenAI has once again raised the bar with its latest iteration. The o3-pro model isn't just faster; it's significantly more logical. In our tests, we found that it could handle multi-step reasoning tasks that previously required human intervention. Whether you're debugging a complex Python script or drafting a 2,000-word market analysis, the coherence of the output is remarkably consistent.\nOne of the most impressive upgrades is the improved integration with DALL-E 3. The images are now more photorealistic and adhere more strictly to complex prompts involving text or specific architectural layouts."
      },
      {
        title: "Enterprise Grade Productivity",
        content: "For businesses, ChatGPT's Team and Enterprise tiers offer a level of data security and administrative control that is hard to beat. The ability to create 'Custom GPTs'—mini-apps tailored to your specific company knowledge base—is a game changer. We've seen teams use this for internal onboarding, real-time code reviews, and even automated customer support triage."
      }
    ],
    comparison: "While Claude 3.5 Sonnet might edge out ChatGPT in purely creative writing tasks, ChatGPT's ability to 'act'—running code, searching the web, and generating images—makes it a more versatile swiss-army knife for the average professional.",
    faqs: [
      { question: "Is ChatGPT Plus worth $20?", answer: "Yes, if you use AI for more than 2 hours a day. The access to o3-pro and advanced data analysis alone is worth the price for professionals." },
      { question: "Can it replace Google Search?", answer: "Partially. With the SearchGPT feature, it provides cited, real-time info, but Google is still better for local business searches." }
    ],
    verdict: "ChatGPT remains the most well-rounded AI on the market. While competitors like Claude might beat it in specific writing tasks, ChatGPT's ecosystem and tool integration provide the absolute best value for $20.",
    pros: ["Highly versatile across all domains", "Excellent web search capabilities", "Massive ecosystem of custom GPTs"],
    cons: ["Can be prone to 'hallucinations' in complex math", "Pro tiers can be expensive for casual users"]
  },
  {
    id: 2,
    title: "Claude",
    slug: "claude-ai-review",
    category: "Writing & Coding",
    rating: 4.8,
    description: "Anthropic's Claude is favored by professionals for its human-like writing style and massive 1M token context window. It's the ultimate tool for analyzing entire codebases or long documents.",
    image: "/claude.png",
    tags: ["Human-like", "Long Context", "Privacy Focus"],
    pricing: "Free / $20 Pro",
    scoreBreakdown: {
      reasoning: 92,
      writing: 98,
      coding: 94,
      context: 100
    },
    useCases: ["Creative Writing", "Large Document Analysis", "Coding Workflows"],
    detailedSections: [
      {
        title: "The King of Context",
        content: "The standout feature of Claude is undoubtedly its massive context window. Being able to upload a 500-page PDF and ask specific, nuanced questions about a footnote on page 412 is a superpower. For legal teams, researchers, and developers, this is often the deciding factor in choosing Claude over its competitors.\nMoreover, Claude's writing style is famously more 'human.' It avoids the typical AI tropes and corporate fluff that often plague GPT-generated text, making it the preferred choice for copywriters and content creators."
      },
      {
        title: "Coding and Technical Prowess",
        content: "Claude 3.5 Sonnet has consistently topped coding benchmarks. Its 'Artifacts' UI feature—which allows you to see code, diagrams, and websites render in real-time alongside the chat—makes it the best environment for rapid prototyping. If you are building a React app or debugging a complex API, Claude's logic feels more 'aware' of the overall project structure."
      }
    ],
    comparison: "In a head-to-head with ChatGPT, Claude wins on pure writing quality and context size. However, it lacks the multi-modal 'actions' (like image generation) that make ChatGPT so versatile.",
    faqs: [
      { question: "Is Claude better than ChatGPT for coding?", answer: "Many developers say yes. Its Artifacts feature and logical consistency in large projects are superior." },
      { question: "Does Claude have an app?", answer: "Yes, Claude has both iOS and Android apps that are extremely polished and support file uploads." }
    ],
    verdict: "Claude is the writer's choice. Its 1M token context window is unmatched for researchers and developers working with massive codebases.",
    pros: ["Superior natural language processing", "Handles massive document sets easily", "Less restrictive than competitors"],
    cons: ["No built-in image generation", "Search capabilities less integrated than ChatGPT"]
  },
  {
    id: 3,
    title: "Perplexity AI",
    slug: "perplexity-ai-search",
    category: "AI Search",
    rating: 4.7,
    description: "A hybrid between a search engine and a chatbot. Perplexity provides real-time answers with transparent, clickable citations, making it the best tool for accurate research.",
    image: "/ai_logos.png",
    tags: ["Research", "Citations", "Real-time"],
    pricing: "Free / $20 Pro",
    scoreBreakdown: {
      accuracy: 98,
      speed: 92,
      search: 96,
      utility: 88
    },
    useCases: ["Academic Research", "Fact Checking", "Real-time News Tracking"],
    verdict: "If you value accuracy and sources over conversational flair, Perplexity is the best search companion available today.",
    pros: ["Extremely accurate with sources", "Real-time information access", "Clean, ad-free research interface"],
    cons: ["Less creative than Claude/ChatGPT", "Mobile app features lag behind web"]
  },
  {
    id: 4,
    title: "Midjourney",
    slug: "midjourney-v7-review",
    category: "Image Generation",
    rating: 4.9,
    description: "The premier tool for AI-generated art. Midjourney produces the highest quality, most artistic images available today, with deep controls for professional creators.",
    image: "/ai_logos.png",
    tags: ["Artistic", "High Quality", "Pro Controls"],
    pricing: "Starts at $10/mo",
    scoreBreakdown: {
      aesthetics: 100,
      control: 90,
      realism: 95,
      innovation: 94
    },
    useCases: ["Concept Art", "Digital Marketing Assets", "UI Mockups"],
    verdict: "Midjourney remains the undisputed king of AI aesthetics. For professional artists and designers, the subscription pays for itself in the first hour.",
    pros: ["Best-in-class aesthetic quality", "Powerful style and lighting controls", "Constant rapid updates"],
    cons: ["Discord interface can be clunky", "Steep learning curve for prompts"]
  },
  {
    id: 5,
    title: "Runway Gen-3 Alpha",
    slug: "runway-gen3-review",
    category: "Video Generation",
    rating: 4.8,
    description: "Runway Gen-3 Alpha is a massive leap forward in AI video, offering hyper-realistic motion and physics that were previously impossible.",
    image: "/video_ai.png",
    tags: ["Professional", "Physics", "VFX"],
    pricing: "Starts at $12/mo",
    scoreBreakdown: { realism: 96, motion: 98, control: 85, speed: 80 },
    useCases: ["CGI & VFX", "Marketing Promos", "Social Media Content"],
    detailedSections: [
      {
        title: "The New Standard for AI Video",
        content: "Runway Gen-3 Alpha introduces a level of temporal consistency that is frankly staggering. Unlike earlier models that suffered from 'fluid' or 'melting' shapes, Gen-3 maintains the structural integrity of objects throughout the shot. This is particularly noticeable in complex human movements like walking or dancing.\nFor professional editors, the ability to control camera movement with text prompts (e.g., 'Slow cinematic zoom in') is a game changer for storyboarding."
      }
    ],
    comparison: "Runway Gen-3 is more geared towards professional VFX artists, whereas Luma is often preferred for its ease of use for social media creators.",
    faqs: [
      { question: "Is Runway Gen-3 free?", answer: "There is no free tier for Gen-3 Alpha; it requires a paid subscription to use." }
    ],
    pros: ["Incredible physics and motion", "High resolution output", "Precise camera controls"],
    cons: ["No free tier", "High computational cost per generation"]
  },
  {
    id: 6,
    title: "Luma Dream Machine",
    slug: "luma-dream-machine-review",
    category: "Video Generation",
    rating: 4.7,
    description: "Luma's Dream Machine is an incredibly fast, capable AI video generator that excels at realistic human-object interactions.",
    image: "/video_ai.png",
    tags: ["Realistic", "Fast", "Creative"],
    pricing: "Free / $30 Pro",
    scoreBreakdown: { realism: 94, consistency: 90, creative: 95, speed: 92 },
    useCases: ["Meme Creation", "Product Showcase", "B-Roll Generation"],
    detailedSections: [
      {
        title: "Speed Meets Quality",
        content: "What sets Luma apart is how quickly it can generate high-fidelity video. In our tests, Luma was consistently faster than Runway while maintaining a high level of photorealism. It is particularly good at 'understanding' how light interacts with skin and fabric, making it ideal for fashion or portrait-style videos.\nThe 'Image-to-Video' feature is perhaps the best in the industry, allowing you to breathe life into static photos with surprising accuracy."
      }
    ],
    comparison: "Luma is the best choice for beginners and creators who need fast results, while Runway remains the choice for deep technical control.",
    faqs: [
      { question: "How many free generations do I get?", answer: "Luma currently offers 30 free generations per month on their basic plan." }
    ],
    pros: ["Fastest generation times", "Industry-leading Image-to-Video", "Accessible free tier"],
    cons: ["Occasional 'AI artifacts' in complex background", "Lower resolution than Runway's pro tier"]
  },
  {
    id: 7,
    title: "Flux.1 [dev]",
    slug: "flux1-image-gen-review",
    category: "Image Generation",
    rating: 4.9,
    description: "Flux.1 has taken the AI world by storm with its incredible ability to render text and complex human anatomy with near-perfect accuracy.",
    image: "/ai_logos.png",
    tags: ["Text Rendering", "Realistic", "Open Weight"],
    pricing: "Free (API/Local) / Paid",
    scoreBreakdown: { realism: 98, text: 100, prompt: 96, accessibility: 90 },
    useCases: ["Logo Design", "Social Media Graphics", "High-End Photorealism"],
    detailedSections: [
      {
        title: "The King of Text",
        content: "Flux.1 is the first image generator that truly 'understands' text. You can ask for a neon sign that says 'AI Reviewer' and it will render it perfectly, every single time. Beyond text, its handling of hands, eyes, and skin textures is currently the best in the industry, even surpassing Midjourney v6 in some categories."
      }
    ],
    comparison: "Flux.1 is better for graphic design and branding, while Midjourney is often more 'artistic' and atmospheric.",
    faqs: [
      { question: "Is Flux.1 free?", answer: "The [dev] and [schnell] weights are open, meaning you can run them for free if you have a powerful PC." }
    ],
    pros: ["Perfect text rendering", "Incredible realism", "Open-source accessibility"],
    cons: ["Requires high-end hardware for local use", "Less artistic 'vibe' than Midjourney"]
  },
  {
    id: 8,
    title: "Leonardo.ai",
    slug: "leonardo-ai-review",
    category: "Creative Suite",
    rating: 4.7,
    description: "Leonardo.ai is more than just an image generator; it's a full-featured creative suite with built-in editing, canvas, and motion tools.",
    image: "/ai_logos.png",
    tags: ["Creative Suite", "Editing", "Gaming"],
    pricing: "Free / $12 Pro",
    scoreBreakdown: { features: 100, versatility: 98, quality: 90, speed: 94 },
    useCases: ["Game Asset Design", "E-commerce Photography", "Motion Graphics"],
    detailedSections: [
      {
        title: "A Designer's Dream",
        content: "Leonardo provides a set of tools that Midjourney lacks, including a 'Canvas' for outpainting and inpainting, and 'AI Motion' to turn your images into short clips. It is the perfect middle ground for designers who need both quality and control."
      }
    ],
    comparison: "Leonardo is a full editor, whereas Midjourney is a pure generator. Use Leonardo if you need to edit and refine your AI assets.",
    faqs: [
      { question: "Is Leonardo free?", answer: "Yes, they provide 150 free tokens daily which reset every 24 hours." }
    ],
    pros: ["Full creative suite with canvas", "Excellent UI/UX", "Generous daily free tier"],
    cons: ["Base model quality slightly below Flux/Midjourney", "Can be overwhelming for beginners"]
  }
];

export function getToolBySlug(slug) {
  return tools.find(t => t.slug === slug);
}
