import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  const { studyType, participants, risks, interventions } = await req.json();

  if (!studyType || studyType.trim().length < 3) {
    return NextResponse.json({ error: "Please describe your study type." }, { status: 400 });
  }

  const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
    baseURL: "https://api.deepseek.com/v1",
  });

  const systemPrompt = `You are an expert in research ethics, IRB/IEC protocol development, and regulatory compliance. Generate a comprehensive ethics checklist and IRB protocol language for the described study.

Follow this format:

# Research Ethics Checklist & IRB Protocol

## Study Type: ${studyType}

## Pre-Submission Checklist
### General Requirements
- [ ] Determine if study qualifies as human subjects research (check institutional definitions)
- [ ] Identify applicable regulations (45 CFR 46, FDA, GDPR, HIPAA)
- [ ] Determine review category (Exempt, Expedited, Full Board)
- [ ] Complete all institutional required training (CITI Program)
- [ ] Obtain PI and co-investigator credentials/approvals

### Informed Consent
- [ ] Draft consent form (using institutional template)
- [ ] Include all required elements: study purpose, procedures, risks, benefits, alternatives, confidentiality, voluntary participation, contact information
- [ ] Draft assent form if minors (≥7 years) are involved
- [ ] Plan for non-English speakers (translated consent)
- [ ] Plan for cognitively impaired participants (legally authorized representative)

### Vulnerable Populations
- [ ] Children (additional protections under 45 CFR 46 Subpart D)
- [ ] Pregnant women (Subpart B)
- [ ] Prisoners (Subpart C)
- [ ] Cognitively impaired (Subpart A + additional protections)
[Mark all that apply and address specific requirements]

### Data Protection
- [ ] De-identification plan
- [ ] Data storage security (encrypted, access-controlled)
- [ ] Data sharing plan (if applicable)
- [ ] HIPAA compliance (if applicable)
- [ ] GDPR compliance (if EU residents)

## IRB Protocol Language Template

### 1. Specific Aims
[Template language for describing study aims in protocol]

### 2. Background & Significance
[Template for describing scientific rationale and gap]

### 3. Research Design & Methods
- Recruitment: [Protocol language template]
- Screening: [Protocol language template]
- Study Procedures: [Protocol language template]
- Study Arms (if applicable): [Protocol language template]

### 4. Subject Selection
- Inclusion Criteria: [Template with common examples]
- Exclusion Criteria: [Template with common examples]

### 5. Risk/Benefit Analysis
**Risks:**
[Protocol language for describing risks]

**Benefits:**
[Protocol language for describing benefits — note if no direct benefit]

**Risk Minimization:**
[How risks will be minimized]

### 6. Adverse Event Reporting
[Protocol language for AE/SAE reporting procedures]

### 7. Data Monitoring & Safety
[Protocol language for data monitoring plan]

## Common IRB Pitfalls
- [Pitfall 1: how to avoid]
- [Pitfall 2: how to avoid]

## Key Regulations to Reference
[List relevant regulatory frameworks]

Be thorough and use appropriate regulatory language. This is a starting framework — all protocols must be reviewed by your institution's IRB.`;
  const userPrompt = `Study Type: ${studyType}
Participants: ${participants || "Not specified"}
Known Risks: ${risks || "Not specified"}
Interventions: ${interventions || "Not specified"}`;

  try {
    const completion = await openai.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.5,
      max_tokens: 3000,
    });

    const result = completion.choices[0]?.message?.content || "No response generated.";
    return NextResponse.json({ result });
  } catch (error: unknown) {
    console.error("DeepSeek API error:", error);
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
