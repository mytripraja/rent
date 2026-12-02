import { Region, Copy } from '../ScreenControls'
const imgBuilding2 = "/frame-icons/41_14577.svg";
const imgHouse = "/frame-icons/41_14580.svg";
const imgWallet = "/frame-icons/41_14583.svg";
const imgReceipt = "/frame-icons/41_14586.svg";
const imgMegaphone = "/frame-icons/41_14589.svg";
const imgWrench = "/frame-icons/41_14592.svg";
const imgFileText = "/frame-icons/41_14595.svg";
const imgSettings = "/frame-icons/41_14598.svg";
const imgCircleUserRound = "/frame-icons/41_14601.svg";
const imgSearch = "/frame-icons/41_14604.svg";
const imgBell = "/frame-icons/41_14607.svg";
const imgMegaphone1 = "/frame-icons/41_14610.svg";
const imgWrench1 = "/frame-icons/41_14613.svg";
const imgFileText1 = "/frame-icons/41_14616.svg";

type PaymentStatusProps = {
  className?: string;
  status?: "Paid" | "Approved";
};

function PaymentStatus({ className, status = "Paid" }: PaymentStatusProps) {
  const isApproved = status === "Approved";
  return (
    <div className={className || "bg-[var(--rm-surface-success,#eef7f0)] content-stretch flex items-start overflow-clip px-[8px] py-[4px] relative rounded-[6px]"} id={isApproved ? "node-17_1617" : "node-17_1605"}>
      <p className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[11px] text-[color:var(--rm-brand-forest,#166534)] whitespace-nowrap" id={isApproved ? "node-17_1616" : "node-17_1604"}>
        {isApproved ? "Approved" : "Paid"}
      </p>
    </div>
  );
}

export default function V2DesktopTenantHomeLight() {
  return (
    <Region className="bg-[var(--rm-surface-background,#f7f8fa)] content-stretch flex items-start relative size-full" data-node-id="41:14094" data-name="V2 / Desktop — Tenant home / Light">
      <Region caption="Rental Manager TENANT WORKSPACE Ananya Residences F1 · Arun Kumar Home Payments Bills Notices Maintenance Agreement Settings Arun Kumar Tenant · F1" className="bg-[var(--rm-surface-card,white)] border-[var(--rm-border-default,#e4e7ec)] border-r border-solid content-stretch flex flex-col gap-[22px] h-full items-start overflow-clip pb-[20px] pt-[28px] px-[16px] relative shrink-0 w-[240px]" data-node-id="41:14095" data-name="Persistent navigation">
        <Region caption="Rental Manager" className="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0" data-node-id="41:14096" data-name="Brand">
          <Region className="relative shrink-0 size-[26px]" data-node-id="41:14577" data-name="building-2">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBuilding2} />
          </Region>
          <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[17px] text-[color:var(--rm-text-primary,#17211b)] whitespace-nowrap" data-node-id="41:14098">
            Rental Manager
          </Copy>
        </Region>
        <Region caption="TENANT WORKSPACE Ananya Residences F1 · Arun Kumar" className="[word-break:break-word] bg-[var(--rm-surface-inset,#f7f8fa)] content-stretch flex flex-col gap-[5px] items-start leading-[1.45] not-italic overflow-clip p-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="41:14099" data-name="Workspace identity">
          <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="41:14100">
            TENANT WORKSPACE
          </Copy>
          <Copy className="font-sans font-semibold relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="41:14101">
            Ananya Residences
          </Copy>
          <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="41:14102">
            F1 · Arun Kumar
          </Copy>
        </Region>
        <Region caption="Home Payments Bills Notices Maintenance Agreement Settings" className="content-stretch flex flex-col gap-[3px] items-start overflow-clip relative shrink-0 w-full" data-node-id="41:14103" data-name="Destinations">
          <Region caption="Home" className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="41:14104" data-name="Navigation group">
            <Region caption="Home" className="bg-[var(--rm-surface-success,#eef7f0)] content-stretch flex gap-[10px] h-[39px] items-center overflow-clip px-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="41:14105" data-name="Navigation item">
              <Region className="relative shrink-0 size-[18px]" data-node-id="41:14580" data-name="house">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHouse} />
              </Region>
              <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[1.45] min-w-px not-italic relative text-[13px] text-[color:var(--rm-brand-forest,#166534)]" data-node-id="41:14107">
                Home
              </Copy>
            </Region>
          </Region>
          <Region caption="Payments" className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="41:14108" data-name="Navigation group">
            <Region caption="Payments" className="bg-[var(--rm-surface-card,white)] content-stretch flex gap-[10px] h-[39px] items-center overflow-clip px-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="41:14109" data-name="Navigation item">
              <Region className="relative shrink-0 size-[18px]" data-node-id="41:14583" data-name="wallet">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgWallet} />
              </Region>
              <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[1.45] min-w-px not-italic relative text-[13px] text-[color:var(--rm-text-secondary,#667085)]" data-node-id="41:14111">
                Payments
              </Copy>
            </Region>
          </Region>
          <Region caption="Bills" className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="41:14112" data-name="Navigation group">
            <Region caption="Bills" className="bg-[var(--rm-surface-card,white)] content-stretch flex gap-[10px] h-[39px] items-center overflow-clip px-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="41:14113" data-name="Navigation item">
              <Region className="relative shrink-0 size-[18px]" data-node-id="41:14586" data-name="receipt">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgReceipt} />
              </Region>
              <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[1.45] min-w-px not-italic relative text-[13px] text-[color:var(--rm-text-secondary,#667085)]" data-node-id="41:14115">
                Bills
              </Copy>
            </Region>
          </Region>
          <Region caption="Notices" className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="41:14116" data-name="Navigation group">
            <Region caption="Notices" className="bg-[var(--rm-surface-card,white)] content-stretch flex gap-[10px] h-[39px] items-center overflow-clip px-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="41:14117" data-name="Navigation item">
              <Region className="relative shrink-0 size-[18px]" data-node-id="41:14589" data-name="megaphone">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMegaphone} />
              </Region>
              <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[1.45] min-w-px not-italic relative text-[13px] text-[color:var(--rm-text-secondary,#667085)]" data-node-id="41:14119">
                Notices
              </Copy>
            </Region>
          </Region>
          <Region caption="Maintenance" className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="41:14120" data-name="Navigation group">
            <Region caption="Maintenance" className="bg-[var(--rm-surface-card,white)] content-stretch flex gap-[10px] h-[39px] items-center overflow-clip px-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="41:14121" data-name="Navigation item">
              <Region className="relative shrink-0 size-[18px]" data-node-id="41:14592" data-name="wrench">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgWrench} />
              </Region>
              <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[1.45] min-w-px not-italic relative text-[13px] text-[color:var(--rm-text-secondary,#667085)]" data-node-id="41:14123">
                Maintenance
              </Copy>
            </Region>
          </Region>
          <Region caption="Agreement" className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="41:14124" data-name="Navigation group">
            <Region caption="Agreement" className="bg-[var(--rm-surface-card,white)] content-stretch flex gap-[10px] h-[39px] items-center overflow-clip px-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="41:14125" data-name="Navigation item">
              <Region className="relative shrink-0 size-[18px]" data-node-id="41:14595" data-name="file-text">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFileText} />
              </Region>
              <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[1.45] min-w-px not-italic relative text-[13px] text-[color:var(--rm-text-secondary,#667085)]" data-node-id="41:14127">
                Agreement
              </Copy>
            </Region>
          </Region>
          <Region caption="Settings" className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="41:14128" data-name="Navigation group">
            <Region caption="Settings" className="bg-[var(--rm-surface-card,white)] content-stretch flex gap-[10px] h-[39px] items-center overflow-clip px-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="41:14129" data-name="Navigation item">
              <Region className="relative shrink-0 size-[18px]" data-node-id="41:14598" data-name="settings">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSettings} />
              </Region>
              <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[1.45] min-w-px not-italic relative text-[13px] text-[color:var(--rm-text-secondary,#667085)]" data-node-id="41:14131">
                Settings
              </Copy>
            </Region>
          </Region>
        </Region>
        <Region className="flex-[1_0_0] min-h-px relative w-full" data-node-id="41:14132" data-name="Flexible space" />
        <Region caption="Arun Kumar Tenant · F1" className="content-stretch flex gap-[12px] items-center overflow-clip py-[4px] relative shrink-0 w-full" data-node-id="41:14133" data-name="Record">
          <Region className="relative shrink-0 size-[20px]" data-node-id="41:14601" data-name="circle-user-round">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCircleUserRound} />
          </Region>
          <Region caption="Arun Kumar Tenant · F1" className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[3px] items-start leading-[1.45] min-w-px not-italic overflow-clip relative" data-node-id="41:14135" data-name="Record information">
            <Copy className="font-sans font-semibold relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="41:14136">
              Arun Kumar
            </Copy>
            <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="41:14137">
              Tenant · F1
            </Copy>
          </Region>
        </Region>
      </Region>
      <Region className="content-stretch flex flex-[1_0_0] flex-col h-full items-start min-w-px relative" data-node-id="41:14138" data-name="Workspace">
        <Region caption="Ananya Residences Search your workspace ⌘ K AK" className="bg-[var(--rm-surface-card,white)] border-[var(--rm-border-default,#e4e7ec)] border-b border-solid content-stretch flex gap-[24px] h-[72px] items-center overflow-clip px-[32px] relative shrink-0 w-full" data-node-id="41:14139" data-name="Workspace toolbar">
          <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[1.45] min-w-px not-italic relative text-[13px] text-[color:var(--rm-text-primary,#17211b)]" data-node-id="41:14140">
            Ananya Residences
          </Copy>
          <Region caption="Search your workspace ⌘ K" className="bg-[var(--rm-surface-inset,#f7f8fa)] content-stretch flex gap-[10px] h-[36px] items-center overflow-clip px-[12px] relative rounded-[8px] shrink-0 w-[280px]" data-node-id="41:14141" data-name="Workspace search">
            <Region className="relative shrink-0 size-[16px]" data-node-id="41:14604" data-name="search">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSearch} />
            </Region>
            <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-normal leading-[1.45] min-w-px not-italic relative text-[12px] text-[color:var(--rm-text-secondary,#667085)]" data-node-id="41:14143">
              Search your workspace
            </Copy>
            <Copy className="[word-break:break-word] font-sans font-normal leading-[1.45] not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="41:14144">
              ⌘ K
            </Copy>
          </Region>
          <Region className="relative shrink-0 size-[20px]" data-node-id="41:14607" data-name="bell">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBell} />
          </Region>
          <Region caption="AK" className="bg-[var(--rm-surface-success,#eef7f0)] content-stretch flex items-center justify-center overflow-clip relative rounded-[100px] shrink-0 size-[36px]" data-node-id="41:14146" data-name="Profile">
            <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--rm-brand-forest,#166534)] whitespace-nowrap" data-node-id="41:14147">
              AK
            </Copy>
          </Region>
        </Region>
        <Region className="content-stretch flex flex-[1_0_0] flex-col gap-[20px] items-start min-h-px p-[28px] relative w-full" data-node-id="41:14148" data-name="Page content">
          <Region caption="Welcome home, Arun F1 · Ananya Residences · Your home workspace" className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-node-id="41:14149" data-name="Page heading">
            <Region caption="Welcome home, Arun F1 · Ananya Residences · Your home workspace" className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[1.45] min-w-px not-italic overflow-clip relative" data-node-id="41:14150" data-name="Heading">
              <Copy className="font-sans font-semibold relative shrink-0 text-[24px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="41:14151">
                Welcome home, Arun
              </Copy>
              <Copy className="font-sans font-normal relative shrink-0 text-[14px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="41:14152">
                F1 · Ananya Residences · Your home workspace
              </Copy>
            </Region>
          </Region>
          <Region className="content-stretch flex gap-[24px] items-start overflow-clip relative shrink-0 w-full" data-node-id="41:14153" data-name="Rent and upcoming bill">
            <Region caption="October 2026 rent ₹8,500 Approved 03 Oct 2026 · UPI ₹0 Rent outstanding You’re all set for October. View rent history" className="bg-[var(--rm-surface-success,#eef7f0)] content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px overflow-clip p-[24px] relative rounded-[12px]" data-node-id="41:14154" data-name="October rent receipt">
              <Region caption="October 2026 rent" className="content-stretch flex items-start justify-between overflow-clip relative shrink-0 w-full" data-node-id="41:14155" data-name="Rent heading">
                <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[1.45] min-w-px not-italic relative text-[16px] text-[color:var(--rm-text-primary,#17211b)]" data-node-id="41:14156">
                  October 2026 rent
                </Copy>
                <PaymentStatus className="bg-[var(--rm-surface-success,#eef7f0)] content-stretch flex items-start overflow-clip px-[8px] py-[4px] relative rounded-[6px] shrink-0" />
              </Region>
              <Region caption="₹8,500 Approved 03 Oct 2026 · UPI ₹0 Rent outstanding" className="[word-break:break-word] content-stretch flex gap-[48px] items-start leading-[1.45] not-italic overflow-clip relative shrink-0 w-full" data-node-id="41:14159" data-name="Rent amounts">
                <Region caption="₹8,500 Approved 03 Oct 2026 · UPI" className="content-stretch flex flex-[1_0_0] flex-col gap-[3px] items-start min-w-px overflow-clip relative" data-node-id="41:14160" data-name="Paid amount">
                  <Copy className="font-sans font-semibold relative shrink-0 text-[30px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="41:14161">
                    ₹8,500
                  </Copy>
                  <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-brand-forest,#166534)] w-full" data-node-id="41:14162">
                    Approved 03 Oct 2026 · UPI
                  </Copy>
                </Region>
                <Region caption="₹0 Rent outstanding" className="content-stretch flex flex-[1_0_0] flex-col gap-[3px] items-start min-w-px overflow-clip relative" data-node-id="41:14163" data-name="Outstanding">
                  <Copy className="font-sans font-semibold relative shrink-0 text-[30px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="41:14164">
                    ₹0
                  </Copy>
                  <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-brand-forest,#166534)] w-full" data-node-id="41:14165">
                    Rent outstanding
                  </Copy>
                </Region>
              </Region>
              <Region caption="You’re all set for October. View rent history" className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="41:14166" data-name="Receipt actions">
                <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-normal leading-[1.45] min-w-px not-italic relative text-[12px] text-[color:var(--rm-brand-forest,#166534)]" data-node-id="41:14167">
                  You’re all set for October.
                </Copy>
                <Region caption="View rent history" className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-strong,#cbd5e1)] border-solid content-stretch flex h-[48px] items-center justify-center min-h-[48px] overflow-clip px-[16px] py-[12px] relative rounded-[8px] shrink-0 w-[148px]" data-node-id="41:14168" data-name="Action">
                  <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[normal] min-w-px not-italic relative text-[14px] text-[color:var(--rm-brand-forest,#166534)] text-center" data-node-id="I41:14168;17:1588">
                    View rent history
                  </Copy>
                </Region>
              </Region>
            </Region>
            <Region caption="Water bill Water · October 2026 Due 25 Oct 2026 · F1 allocation Unpaid ₹450 View water bill ₹450 unpaid · due 25 Oct 2026" className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[360px]" data-node-id="41:14171" data-name="Water due">
              <Region caption="Water bill Water · October 2026 Due 25 Oct 2026 · F1 allocation Unpaid ₹450 View water bill ₹450 unpaid · due 25 Oct 2026" className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex flex-col gap-[10px] items-start overflow-clip p-[18px] relative rounded-[12px] shrink-0 w-full" data-node-id="41:14172" data-name="Water bill">
                <Region caption="Water bill" className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="41:14173" data-name="Section heading">
                  <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[1.45] min-w-px not-italic relative text-[16px] text-[color:var(--rm-text-primary,#17211b)]" data-node-id="41:14174">
                    Water bill
                  </Copy>
                </Region>
                <Region caption="Water · October 2026 Due 25 Oct 2026 · F1 allocation Unpaid ₹450" className="border-[var(--rm-border-default,#e4e7ec)] border-b border-solid content-stretch flex gap-[12px] h-[90px] items-center overflow-clip py-[12px] relative shrink-0 w-full" data-node-id="41:14175" data-name="October water allocation">
                  <Region caption="Water · October 2026 Due 25 Oct 2026 · F1 allocation Unpaid" className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip relative" data-node-id="I41:14175;17:1692" data-name="Record information">
                    <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] min-w-full not-italic relative shrink-0 text-[14px] text-[color:var(--rm-text-primary,#17211b)] w-[min-content]" data-node-id="I41:14175;17:1693">
                      Water · October 2026
                    </Copy>
                    <Copy className="[word-break:break-word] font-sans font-normal leading-[1.45] min-w-full not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-[min-content]" data-node-id="I41:14175;17:1694">
                      Due 25 Oct 2026 · F1 allocation
                    </Copy>
                    <Region caption="Unpaid" className="bg-[var(--rm-surface-error,#fef3f2)] content-stretch flex items-start overflow-clip px-[8px] py-[4px] relative rounded-[6px] shrink-0" data-node-id="I41:14175;17:1695" data-name="Status">
                      <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[11px] text-[color:var(--rm-status-error,#dc2626)] whitespace-nowrap" data-node-id="I41:14175;17:1696">
                        Unpaid
                      </Copy>
                    </Region>
                  </Region>
                  <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[15px] text-[color:var(--rm-text-primary,#17211b)] text-right whitespace-nowrap" data-node-id="I41:14175;17:1697">
                    ₹450
                  </Copy>
                </Region>
                <Region caption="View water bill" className="bg-[var(--rm-brand-forest,#166534)] border border-[var(--rm-brand-forest,#166534)] border-solid content-stretch flex h-[48px] items-center justify-center min-h-[48px] overflow-clip px-[16px] py-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="41:14182" data-name="Action">
                  <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[normal] min-w-px not-italic relative text-[14px] text-[color:var(--rm-text-on-destructive,white)] text-center" data-node-id="I41:14182;17:1585">
                    View water bill
                  </Copy>
                </Region>
                <Copy className="[word-break:break-word] font-sans font-normal leading-[1.45] not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="41:14184">
                  ₹450 unpaid · due 25 Oct 2026
                </Copy>
              </Region>
            </Region>
          </Region>
          <Region className="content-stretch flex gap-[24px] items-start overflow-clip relative shrink-0 w-full" data-node-id="41:14185" data-name="Home updates and account">
            <Region className="content-stretch flex flex-[1_0_0] flex-col gap-[20px] items-start min-w-px overflow-clip relative" data-node-id="41:14186" data-name="Home updates">
              <Region className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex flex-col gap-[10px] items-start overflow-clip p-[18px] relative rounded-[12px] shrink-0 w-full" data-node-id="41:14187" data-name="Around your home">
                <Region caption="Around your home View notices →" className="[word-break:break-word] content-stretch flex font-sans font-semibold items-center justify-between leading-[1.45] not-italic overflow-clip relative shrink-0 w-full" data-node-id="41:14188" data-name="Section heading">
                  <Copy className="flex-[1_0_0] min-w-px relative text-[16px] text-[color:var(--rm-text-primary,#17211b)]" data-node-id="41:14189">
                    Around your home
                  </Copy>
                  <Copy className="relative shrink-0 text-[13px] text-[color:var(--rm-brand-forest,#166534)] whitespace-nowrap" data-node-id="41:14190">
                    View notices →
                  </Copy>
                </Region>
                <Region caption="Water supply interruption 21 Oct 2026 · 10 AM–12 PM · Building notice View notice →" className="content-stretch flex gap-[12px] items-center overflow-clip py-[4px] relative shrink-0 w-full" data-node-id="41:14191" data-name="Record">
                  <Region className="relative shrink-0 size-[20px]" data-node-id="41:14610" data-name="megaphone">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMegaphone1} />
                  </Region>
                  <Region caption="Water supply interruption 21 Oct 2026 · 10 AM–12 PM · Building notice" className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[3px] items-start leading-[1.45] min-w-px not-italic overflow-clip relative" data-node-id="41:14193" data-name="Record information">
                    <Copy className="font-sans font-semibold relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="41:14194">
                      Water supply interruption
                    </Copy>
                    <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="41:14195">
                      21 Oct 2026 · 10 AM–12 PM · Building notice
                    </Copy>
                  </Region>
                  <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[14px] text-[color:var(--rm-text-primary,#17211b)] whitespace-nowrap" data-node-id="41:14196">
                    View notice →
                  </Copy>
                </Region>
                <Region className="bg-[var(--rm-border-default,#e4e7ec)] h-px relative shrink-0 w-full" data-node-id="41:14197" data-name="Divider" />
                <Region caption="Kitchen tap leak Request M-104 · In progress View request →" className="content-stretch flex gap-[12px] items-center overflow-clip py-[4px] relative shrink-0 w-full" data-node-id="41:14198" data-name="Record">
                  <Region className="relative shrink-0 size-[20px]" data-node-id="41:14613" data-name="wrench">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgWrench1} />
                  </Region>
                  <Region caption="Kitchen tap leak Request M-104 · In progress" className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[3px] items-start leading-[1.45] min-w-px not-italic overflow-clip relative" data-node-id="41:14200" data-name="Record information">
                    <Copy className="font-sans font-semibold relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="41:14201">
                      Kitchen tap leak
                    </Copy>
                    <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="41:14202">
                      Request M-104 · In progress
                    </Copy>
                  </Region>
                  <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[14px] text-[color:var(--rm-text-primary,#17211b)] whitespace-nowrap" data-node-id="41:14203">
                    View request →
                  </Copy>
                </Region>
                <Region className="bg-[var(--rm-border-default,#e4e7ec)] h-px relative shrink-0 w-full" data-node-id="41:14204" data-name="Divider" />
                <Region caption="Rental agreement Shared with you · PDF Open PDF ↗" className="content-stretch flex gap-[12px] items-center overflow-clip py-[4px] relative shrink-0 w-full" data-node-id="41:14205" data-name="Record">
                  <Region className="relative shrink-0 size-[20px]" data-node-id="41:14616" data-name="file-text">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFileText1} />
                  </Region>
                  <Region caption="Rental agreement Shared with you · PDF" className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[3px] items-start leading-[1.45] min-w-px not-italic overflow-clip relative" data-node-id="41:14207" data-name="Record information">
                    <Copy className="font-sans font-semibold relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="41:14208">
                      Rental agreement
                    </Copy>
                    <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="41:14209">
                      Shared with you · PDF
                    </Copy>
                  </Region>
                  <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[14px] text-[color:var(--rm-text-primary,#17211b)] whitespace-nowrap" data-node-id="41:14210">
                    Open PDF ↗
                  </Copy>
                </Region>
              </Region>
              <Region caption="Rent history All payments → October 2026 · F1 Approved 03 Oct 2026 · UPI ₹8,500" className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex flex-col gap-[10px] items-start overflow-clip p-[18px] relative rounded-[12px] shrink-0 w-full" data-node-id="41:14211" data-name="Rent history">
                <Region caption="Rent history All payments →" className="[word-break:break-word] content-stretch flex font-sans font-semibold items-center justify-between leading-[1.45] not-italic overflow-clip relative shrink-0 w-full" data-node-id="41:14212" data-name="Section heading">
                  <Copy className="flex-[1_0_0] min-w-px relative text-[16px] text-[color:var(--rm-text-primary,#17211b)]" data-node-id="41:14213">
                    Rent history
                  </Copy>
                  <Copy className="relative shrink-0 text-[13px] text-[color:var(--rm-brand-forest,#166534)] whitespace-nowrap" data-node-id="41:14214">
                    All payments →
                  </Copy>
                </Region>
                <Region caption="October 2026 · F1 Approved 03 Oct 2026 · UPI ₹8,500" className="content-stretch flex gap-[20px] items-center overflow-clip relative shrink-0 w-full" data-node-id="41:14215" data-name="Approved payment">
                  <Region caption="October 2026 · F1 Approved 03 Oct 2026 · UPI" className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[3px] items-start leading-[1.45] min-w-px not-italic overflow-clip relative" data-node-id="41:14216" data-name="Payment description">
                    <Copy className="font-sans font-semibold relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="41:14217">
                      October 2026 · F1
                    </Copy>
                    <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="41:14218">
                      Approved 03 Oct 2026 · UPI
                    </Copy>
                  </Region>
                  <PaymentStatus className="bg-[var(--rm-surface-success,#eef7f0)] content-stretch flex items-start overflow-clip px-[8px] py-[4px] relative rounded-[6px] shrink-0" status="Approved" />
                  <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[14px] text-[color:var(--rm-text-primary,#17211b)] whitespace-nowrap" data-node-id="41:14222">
                    ₹8,500
                  </Copy>
                </Region>
              </Region>
            </Region>
            <Region className="content-stretch flex flex-col gap-[20px] items-start overflow-clip relative shrink-0 w-[360px]" data-node-id="41:14223" data-name="Utility and payment information">
              <Region caption="Electricity / EB Electricity · ₹1,240 Paid directly to provider Paid ↗ Informational only. No payment is owed to the owner for this bill." className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex flex-col gap-[10px] items-start overflow-clip p-[18px] relative rounded-[12px] shrink-0 w-full" data-node-id="41:14224" data-name="Electricity / EB">
                <Region caption="Electricity / EB" className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="41:14225" data-name="Section heading">
                  <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[1.45] min-w-px not-italic relative text-[16px] text-[color:var(--rm-text-primary,#17211b)]" data-node-id="41:14226">
                    Electricity / EB
                  </Copy>
                </Region>
                <Region caption="Electricity · ₹1,240 Paid directly to provider Paid ↗" className="border-[var(--rm-border-default,#e4e7ec)] border-b border-solid content-stretch flex gap-[12px] h-[90px] items-center overflow-clip py-[12px] relative shrink-0 w-full" data-node-id="41:14227" data-name="Provider direct bill">
                  <Region caption="Electricity · ₹1,240 Paid directly to provider Paid" className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip relative" data-node-id="I41:14227;17:1700" data-name="Record information">
                    <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] min-w-full not-italic relative shrink-0 text-[14px] text-[color:var(--rm-text-primary,#17211b)] w-[min-content]" data-node-id="I41:14227;17:1701">
                      Electricity · ₹1,240
                    </Copy>
                    <Copy className="[word-break:break-word] font-sans font-normal leading-[1.45] min-w-full not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-[min-content]" data-node-id="I41:14227;17:1702">
                      Paid directly to provider
                    </Copy>
                    <Region caption="Paid" className="bg-[var(--rm-surface-success,#eef7f0)] content-stretch flex items-start overflow-clip px-[8px] py-[4px] relative rounded-[6px] shrink-0" data-node-id="I41:14227;17:1703" data-name="Status">
                      <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[11px] text-[color:var(--rm-brand-forest,#166534)] whitespace-nowrap" data-node-id="I41:14227;17:1704">
                        Paid
                      </Copy>
                    </Region>
                  </Region>
                  <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[15px] text-[color:var(--rm-text-primary,#17211b)] text-right whitespace-nowrap" data-node-id="I41:14227;17:1705">
                    ↗
                  </Copy>
                </Region>
                <Copy className="[word-break:break-word] font-sans font-normal leading-[1.45] not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="41:14234">
                  Informational only. No payment is owed to the owner for this bill.
                </Copy>
              </Region>
              <Region className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex flex-col gap-[10px] items-start overflow-clip p-[18px] relative rounded-[12px] shrink-0 w-full" data-node-id="41:14235" data-name="Already made a payment?">
                <Region caption="Already made a payment?" className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="41:14236" data-name="Section heading">
                  <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[1.45] min-w-px not-italic relative text-[16px] text-[color:var(--rm-text-primary,#17211b)]" data-node-id="41:14237">
                    Already made a payment?
                  </Copy>
                </Region>
                <Copy className="[word-break:break-word] font-sans font-normal leading-[1.45] not-italic relative shrink-0 text-[14px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="41:14238">
                  Submit proof for another bill or payment. Your October rent is already settled.
                </Copy>
                <Region caption="Submit a payment" className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-strong,#cbd5e1)] border-solid content-stretch flex h-[48px] items-center justify-center min-h-[48px] overflow-clip px-[16px] py-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="41:14239" data-name="Action">
                  <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[normal] min-w-px not-italic relative text-[14px] text-[color:var(--rm-brand-forest,#166534)] text-center" data-node-id="I41:14239;17:1588">
                    Submit a payment
                  </Copy>
                </Region>
                <Copy className="[word-break:break-word] font-sans font-normal leading-[1.45] not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="41:14242">
                  Opening UPI does not verify payment. Submissions remain Pending Approval until reviewed.
                </Copy>
              </Region>
            </Region>
          </Region>
        </Region>
      </Region>
    </Region>
  );
}
