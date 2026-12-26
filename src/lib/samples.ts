import type { SampleSop } from "@/lib/types";

export const SAMPLE_SOPS: SampleSop[] = [
  {
    id: "phishing-incident",
    label: "Phishing & Security Incident Response",
    blurb: "Security operations SOP for suspected phishing and account compromise.",
    text: `Phishing & Security Incident Response SOP
Owner: Security Operations
Applies to: All employees, contractors, and interns

1. Purpose
This SOP explains how to recognize, report, and contain a suspected phishing email or security incident. Fast reporting limits credential theft and lateral movement.

2. Recognize a suspected phishing message
Treat a message as suspicious if it has any of the following:
- Unexpected urgency, threats, or requests to bypass normal process
- A sender domain that does not match the real company or vendor
- Links that do not match the displayed URL
- Requests for passwords, MFA codes, gift cards, or wire transfers
- Unexpected attachments, especially .html, .zip, or macro-enabled files

3. Immediate employee actions
If you suspect phishing or credential theft:
- Do not click links, open attachments, or reply to the sender
- Do not forward the message to coworkers
- Report the message within 15 minutes using the Report Phish button or by emailing soc@examplecorp.com
- If you already clicked a link or entered a password, call the Security Hotline immediately at extension 4357 and say "possible compromise"
- Disconnect from VPN only if Security instructs you to do so
- Preserve the original email. Do not delete it.

4. Security Operations containment
SOC analysts must:
- Acknowledge employee reports within 10 minutes during business hours
- Reset credentials and revoke active sessions if a password or MFA code was entered
- Search mail logs for the same sender or URL and quarantine matching messages
- Open an incident ticket with severity, affected users, and timeline
- Notify Legal and Communications before any customer-facing statement

5. Never do the following
- Never share MFA codes, even with someone claiming to be IT
- Never approve an unexpected MFA prompt
- Never investigate a live phishing site from a personal device
- Never post incident details in public chat channels

6. After-action
The reporter's manager confirms the employee completed reporting. Security publishes a short internal note if a campaign is confirmed. Employees who reported quickly are recognized; delayed reporting is coached, not punished.`,
  },
  {
    id: "customer-escalation",
    label: "Customer Escalation & Refund Handling",
    blurb: "Support SOP for angry customers, refunds, and manager escalations.",
    text: `Customer Escalation & Refund Handling SOP
Owner: Customer Support Operations
Applies to: Support agents, team leads, and success managers

1. Purpose
This SOP keeps customer conversations calm, consistent, and policy-backed when a customer asks for a refund, threatens a chargeback, or demands a manager.

2. First response standards
- Greet the customer by name and acknowledge the specific issue
- Do not argue, blame the customer, or promise an outcome before checking the account
- Restate the request in one sentence so the customer knows they were heard
- Pull the order, subscription, and prior ticket history before offering a remedy

3. Refund eligibility
A refund may be issued when:
- The request is within 30 days of purchase and the product was not fully consumed
- The customer was billed after a documented cancellation
- A confirmed product defect or outage prevented use
A refund must be escalated to a team lead when:
- The amount is over $250
- The customer threatens a chargeback, legal action, or public review
- The account shows more than two refunds in 90 days

4. Escalation path
- Agents handle eligible refunds under $250 without a lead
- If the customer asks for a manager, offer a lead callback within 4 business hours
- If the customer is abusive, set a boundary once, then transfer to a lead
- Never put a customer on hold for more than 2 minutes without checking back

5. Required documentation
Every refund or escalation ticket must include:
- Customer request in their own words
- Eligibility check result
- Amount, reason code, and approver if a lead was required
- Next step and promised follow-up time

6. Never do the following
- Never issue a refund to a different payment method than the original charge
- Never share internal notes, risk scores, or another customer's data
- Never tell a customer to "just dispute it with the bank"
- Never close an escalated ticket without a documented resolution or scheduled follow-up`,
  },
  {
    id: "pr-secrets",
    label: "Engineering PR & Secrets Hygiene",
    blurb: "Engineering policy for pull requests, code review, and secret handling.",
    text: `Engineering PR & Secrets Hygiene Policy
Owner: Engineering Productivity and Security
Applies to: All engineers, including interns and contractors

1. Purpose
This policy keeps production credentials out of source control and makes pull requests reviewable, reversible, and safe to ship.

2. Pull request requirements
Every pull request must:
- Have a clear title and a description of the user-facing or operational change
- Link the ticket or incident it addresses
- Include tests or a written reason tests are not needed
- Stay focused. Unrelated refactors belong in a separate PR
- Pass CI before review is requested

3. Code review rules
- Authors may not approve their own pull request
- At least one reviewer who did not write the change must approve before merge
- Reviewers check for correctness, security, and whether secrets or personal data are exposed
- High-risk changes (auth, payments, data deletion, infrastructure) need a second reviewer from the owning team
- Do not merge with failing checks unless an incident commander grants a documented exception

4. Secrets hygiene
- Never commit API keys, passwords, tokens, private keys, or .env files
- Store secrets in the approved secret manager, not in chat, tickets, or screenshots
- If a secret is committed, treat it as compromised: revoke it, rotate it, and notify Security the same day
- Use short-lived credentials for local development whenever the platform supports them
- Redact secrets from logs, error reports, and pull request comments

5. Incident response for leaked secrets
If you find a secret in a repository, log, or screenshot:
- Do not paste the secret into Slack or a ticket
- Revoke or rotate the credential immediately if you have access
- Open a Security incident and include the repository, file path, and commit SHA
- Remove the secret from the latest code, then follow Security's guidance on history cleanup

6. Never do the following
- Never disable secret scanning to "unblock" a merge
- Never share production credentials in a pull request description
- Never force-push to main
- Never approve a PR solely because CI is green`,
  },
];

export function getSampleById(id: string): SampleSop | undefined {
  return SAMPLE_SOPS.find((sample) => sample.id === id);
}
