/* ==========================================================================
   PARANTI MEDIA — SERVICE AGREEMENT
   The text of PARANTHI MEDIA AGREEMENT.pdf, rearranged for reading.

   TWO RULES WERE FOLLOWED, AND THEY MATTER:

   1. NOT ONE WORD WAS CHANGED. Every sentence below is verbatim from the
      signed document. Clauses have been grouped and reordered so a client
      can find things, and nothing else was touched — no tightening, no
      tidying, no "clearer" phrasing. This is a contract; rewriting it is a
      lawyer's job, not a developer's.

   2. THE ORIGINAL NUMBERS ARE KEPT. Clause 16 is still clause 16 even
      though it now reads third. Renumbering would break every reference
      back to the copy a client has already signed. The numbers are out of
      sequence on the page on purpose — that is the point of them.

   The five parts are the only thing that is new: the original runs 1–22 in
   a single column that mixes money, ownership and liability together, so
   the parts gather what belongs together.

   LEFT OUT DELIBERATELY: the cover block on page 1 ("Hello (*****)",
   service cycle, type, duration, price). That is per-client, carries blank
   placeholders, and belongs in the copy that gets sent to a client — not on
   a public page.

   Block shapes: { p } a paragraph · { h } a sub-heading ·
   { lead, items } a lead-in line with bullets.
   ========================================================================== */

export const AGREEMENT = {
  title: "Social Media & Digital Marketing",
  subtitle: "Service Agreement",
  standfirst:
    "These are the terms Paranti Media works under. They are reproduced here word for word from the signed agreement; the clause numbers match that document.",

  parts: [
    {
      numeral: "I",
      title: "The work",
      clauses: [
        {
          n: 1,
          title: "Scope of Services",
          blocks: [
            {
              p: 'Paranti Media ("Agency") shall provide digital marketing services as per the package selected by the Client, which may include social media management, content creation, creative design, reel creation, content scheduling, campaign management, and related marketing services.',
            },
            { h: "Scope of Instagram Management" },
            {
              lead: "Paranti Media's responsibilities are limited to:",
              items: [
                "Creating and uploading posts, stories, and reels.",
                "Designing creatives and marketing content.",
                "Scheduling and publishing content.",
                "Maintaining the Client's Instagram account.",
                "Providing content-related suggestions and recommendations.",
              ],
            },
            {
              lead: "Paranti Media shall not be responsible for:",
              items: [
                "Responding to Direct Messages (DMs).",
                "Managing follower requests.",
                "Handling customer inquiries or complaints.",
                "Generating sales, leads, revenue, or business growth unless specifically included in the selected package.",
                "Managing services not expressly mentioned in the agreed package.",
              ],
            },
          ],
        },
        {
          n: 2,
          title: "Client Responsibilities",
          blocks: [
            {
              lead: "The Client agrees to:",
              items: [
                "Provide timely access to account credentials, brand assets, product information, and other materials required for service delivery.",
                "Review and approve content within the agreed timeline.",
                "Respond promptly to calls, messages, approvals, and information requests.",
              ],
            },
            {
              p: "Any delay in approvals or communication may affect project timelines and posting schedules, for which Paranti Media shall not be held responsible.",
            },
          ],
        },
        {
          n: 3,
          title: "Content Approval Process",
          blocks: [
            {
              p: "All content, creatives, advertisements, captions, videos, and marketing materials prepared by Paranti Media shall be submitted to the Client for approval before publication.",
            },
            {
              p: "Once approved, the Client accepts responsibility for the accuracy, legality, compliance, and appropriateness of the content.",
            },
            {
              p: "Paranti Media shall not be responsible for any legal, regulatory, reputational, or business consequences arising from content approved by the Client.",
            },
            {
              p: "The Client shall provide approval or feedback within 12 hours of receiving the content. If no response is received within this period, the content shall be deemed approved, and Paranti Media may publish or schedule it accordingly.",
            },
          ],
        },
        {
          n: 6,
          title: "Delivery of Content",
          blocks: [
            {
              p: "All posters, creatives, reels, videos, captions, and digital marketing materials shall be shared with the Client through email/WhatsApp/cloud storage links, or any mutually agreed communication platform.",
            },
          ],
        },
        {
          n: 9,
          title: "Content Posting Responsibility",
          blocks: [
            {
              p: "Paranti Media shall be responsible for posting and scheduling approved content according to the agreed content calendar.",
            },
            {
              p: "Paranti Media shall not be liable for performance fluctuations resulting from platform algorithm changes, outages, policy changes, account restrictions, or technical issues beyond its control.",
            },
          ],
        },
      ],
    },

    {
      numeral: "II",
      title: "Fees and anything extra",
      clauses: [
        {
          n: 16,
          title: "Payment Terms",
          blocks: [
            {
              p: "The Client agrees to pay service fees according to the selected package and agreed payment schedule.",
            },
            { p: "Payments shall be made within 7 days of invoice issuance." },
            {
              p: "Failure to make payments on time may result in suspension, delay, or termination of services until outstanding dues are fully cleared.",
            },
            {
              p: "Additional services requested by the Client shall be invoiced separately.",
            },
          ],
        },
        {
          n: 4,
          title: "Additional Work & Urgent Requests",
          blocks: [
            {
              p: "Any work requested by the Client that falls outside the scope of the selected service package shall be treated as additional work and charged separately based on the nature, complexity, and time involved.",
            },
            {
              p: "Urgent requests requiring priority execution may attract an additional urgency fee starting from Rs. 1500rs or as mutually agreed before commencement of the work.",
            },
          ],
        },
        {
          n: 5,
          title: "Photography, Videography & Modeling Services",
          blocks: [
            {
              p: "Any modeling assignments, product photography, action photography, videography, promotional shoots, or special content production requested by the Client shall be charged separately based on project requirements, location, manpower, equipment, and production costs.",
            },
          ],
        },
        {
          n: 7,
          title: "Advertising & Promotional Activities",
          blocks: [
            {
              p: "Advertising campaigns, influencer marketing, lead generation campaigns, promotional giveaways, boosted posts, and paid advertisements are separate services unless expressly included in the selected package.",
            },
            {
              p: "All advertising budgets payable to third-party platforms shall be borne directly by the Client and are separate from Agency service fees.",
            },
          ],
        },
      ],
    },

    {
      numeral: "III",
      title: "Accounts, ownership and confidence",
      clauses: [
        {
          n: 8,
          title: "Account Access & Ownership",
          blocks: [
            {
              p: "The Client agrees to provide the necessary social media account credentials and access permissions required for account management.",
            },
            {
              p: "All social media accounts, advertising accounts, business profiles, and associated data owned by the Client shall remain the property of the Client.",
            },
            {
              p: "Paranti Media shall be granted administrative access solely for the purpose of providing services under this Agreement.",
            },
            {
              p: "To avoid account security issues, account access should be managed carefully. Paranti Media shall not be responsible for issues arising from multiple simultaneous logins, password changes, unauthorized access, hacking incidents, platform restrictions, or actions taken by third parties.",
            },
          ],
        },
        {
          n: 10,
          title: "Intellectual Property",
          blocks: [
            {
              p: "All campaigns, designs, creatives, images, videos, captions, marketing strategies, concepts, and materials created by Paranti Media under this Agreement shall remain the intellectual property of Paranti Media until full payment of all outstanding invoices has been received.",
            },
            {
              p: "Upon receipt of full payment, the Client shall receive the right to use the approved content for their business marketing and promotional purposes.",
            },
            {
              p: "Paranti Media retains ownership of its proprietary methods, templates, systems, workflows, tools, strategies, and know-how.",
            },
          ],
        },
        {
          n: 11,
          title: "Portfolio & Marketing Rights",
          blocks: [
            {
              p: "Unless otherwise agreed in writing, Paranti Media may display the Client's name, logo, publicly available content, and completed work in its portfolio, website, social media pages, presentations, case studies, and marketing materials for promotional purposes.",
            },
          ],
        },
        {
          n: 12,
          title: "Confidentiality",
          blocks: [
            {
              p: "Both Parties agree to maintain strict confidentiality regarding all non-public business, financial, technical, customer, and proprietary information shared during the term of this Agreement.",
            },
            {
              p: "Paranti Media shall not disclose any confidential information to third parties without prior written consent from the Client.",
            },
            {
              p: "Paranti Media shall not copy, share, sell, distribute, or use confidential information, customer data, proprietary information, or business materials for purposes unrelated to this Agreement.",
            },
            {
              p: "These obligations shall survive termination of the Agreement.",
            },
          ],
        },
      ],
    },

    {
      numeral: "IV",
      title: "What is not promised",
      clauses: [
        {
          n: 13,
          title: "Performance Disclaimer",
          blocks: [
            {
              p: "Paranti Media shall use commercially reasonable efforts and professional expertise in providing digital marketing services.",
            },
            {
              lead: "However, Paranti Media does not guarantee:",
              items: [
                "Specific follower growth.",
                "Engagement rates.",
                "Reach or impressions.",
                "Website traffic.",
                "Lead generation.",
                "Sales or revenue increases.",
                "Return on Investment (ROI).",
                "Viral content performance.",
              ],
            },
            {
              p: "The Client acknowledges that social media and marketing results depend on numerous external factors including market conditions, audience behaviour, competition, platform algorithms, and policy changes beyond the Agency's control.",
            },
          ],
        },
        {
          n: 14,
          title: "Platform Policy Compliance",
          blocks: [
            {
              p: "The Client acknowledges that social media platforms may modify their algorithms, advertising policies, community guidelines, account requirements, or technical systems at any time.",
            },
            {
              p: "Paranti Media shall not be liable for account suspensions, restrictions, removals, content takedowns, reduced reach, or other actions imposed by third-party platforms.",
            },
          ],
        },
        {
          n: 15,
          title: "Indemnification",
          blocks: [
            {
              p: "The Client warrants that all information, materials, trademarks, logos, images, videos, and content supplied to Paranti Media are legally owned or authorized for use.",
            },
            {
              p: "The Client agrees to indemnify and hold harmless Paranti Media against any claims, losses, damages, liabilities, or legal expenses arising from the use of such materials.",
            },
          ],
        },
        {
          n: 20,
          title: "Limitation of Liability",
          blocks: [
            {
              p: "Paranti Media shall not be liable for indirect, incidental, special, consequential, or punitive damages arising from the services provided under this Agreement.",
            },
            {
              p: "The maximum liability of Paranti Media under this Agreement shall not exceed the total fees paid by the Client during the term of the Agreement.",
            },
          ],
        },
      ],
    },

    {
      numeral: "V",
      title: "Term, renewal and ending it",
      clauses: [
        {
          n: 17,
          title: "Contract Validity",
          blocks: [
            {
              p: "This Agreement shall remain valid until the date agreed upon by the parties and until payment has been made in full.",
            },
            {
              p: "Upon expiry, the Agreement may be renewed, extended, or terminated through mutual written agreement between both Parties.",
            },
          ],
        },
        {
          n: 18,
          title: "Contract Renewal",
          blocks: [
            {
              p: "The Client may renew the Agreement upon completion of the contract period, subject to settlement of all outstanding payments.",
            },
            {
              p: "Paranti Media reserves the right to revise service packages, pricing, deliverables, and contractual terms at the time of renewal.",
            },
          ],
        },
        {
          n: 19,
          title: "Contract Termination",
          blocks: [
            {
              p: "Either Party may terminate this Agreement by providing at least one (1) month's written notice/email to the other Party.",
            },
            {
              p: "If the Agreement is terminated before first half of month, the Client shall remain responsible for payment of all services rendered, work completed, and expenses incurred up to the effective termination date.",
            },
            {
              p: "All outstanding payments shall become immediately due upon termination.",
            },
          ],
        },
        {
          n: 21,
          title: "Governing Law & Jurisdiction",
          blocks: [
            {
              p: "This Agreement shall be governed and interpreted in accordance with the laws of India.",
            },
            {
              p: "Any disputes arising out of or related to this Agreement shall be subject to the exclusive jurisdiction of the courts located in Mysuru, Karnataka.",
            },
          ],
        },
        {
          n: 22,
          title: "Acceptance",
          blocks: [
            {
              p: "By signing below, both Parties acknowledge that they have read, understood, and agreed to all terms and conditions contained in this Agreement.",
            },
            {
              p: "If you have any questions or require clarification regarding this Agreement, please feel free to contact Paranti Media.",
            },
          ],
        },
      ],
    },
  ],
};
