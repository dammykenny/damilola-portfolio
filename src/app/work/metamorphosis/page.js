import CaseStudyShell from "@/components/case-studies/CaseStudyShell";

export const metadata = { title: "Metamorphosis | Damilola Ayoola" };

export default function Page() {
  return (
    <CaseStudyShell
      number="01"
      eyebrow="Audit automation for Nigerian bank statements"
      title="Metamorphosis"
      status="Active development · not yet open to the public"
      stack={["Next.js", "FastAPI", "Python", "pdfplumber", "pandas", "openpyxl"]}
      problem="Auditing a client's bank statements by hand is slow and error-prone. The work isn't just copying figures. Every transaction has to be read, named, sorted under the right head and checked against the bank's own balances, often from crooked scans, before the working paper can be finished."
      system="Metamorphosis takes a bank statement and gives back the audit working paper. It reads each line, works out who was paid and who paid in, checks every running balance against the figure printed by the bank, and lays the transactions out under their heads with totals that agree with the statement. Firms can upload one working paper they finished by hand, and new statements come out in that same layout. Free PDF tools (merge, split, extract, reorder, rotate, compress, PDF to Excel) sit in the same workspace."
      decisions={[
        "Check every figure against the bank's own running balance, so the tool catches its own reading mistakes instead of passing them on.",
        "Flag any row it can't confirm, rather than guessing.",
        "Learn the firm's format from one finished working paper, instead of forcing a fixed template.",
        "Keep the PDF tools and the audit engine as separate services behind a versioned API.",
      ]}
      progress={[
        {
          state: "Working today",
          items: [
            "Reads Nigerian bank statements, including scanned ones",
            "Balance check against the bank's own figures; any row it can't confirm is shown beside the original page for review",
            "Narration analysis: payees, payers, bank charges and taxes",
            "A finished audit as one Excel workbook (nine sheets) in the firm's own layout, plus a PDF audit report",
            "Red flags: possible duplicates, gaps and transfers between the client's own accounts",
            "Bank reconciliation of the cash book against the statement",
            "A page for each client, keeping their statements and audits together",
            "Nine PDF tools plus PDF to Excel",
            "Tested on more than 170 bank statements",
          ],
        },
        { state: "Next", items: ["Opening it to the public online", "Accounts and payments"] },
      ]}
      outcome="A working audit tool that takes a statement from upload to a finished, balance-checked working paper and audit report."
      screenshots={[
        { src: "/projects/metamorphosis/front-page.png", label: "Front page", alt: "Metamorphosis front page: from bank statement to finished working paper" },
        { src: "/projects/metamorphosis/working-paper.png", label: "Statement to working paper", alt: "Metamorphosis demo turning a sample bank statement into an audit working paper" },
        { src: "/projects/metamorphosis/firm-format.png", label: "Your firm’s format", alt: "Metamorphosis working paper laid out in a firm’s own columns" },
      ]}
    />
  );
}
