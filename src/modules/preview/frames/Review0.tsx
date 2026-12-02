import { Region, Copy } from '../ScreenControls'
const imgBuilding2 = "/frame-icons/52_19927.svg";
const imgLayoutDashboard = "/frame-icons/52_19935.svg";
const imgHouse = "/frame-icons/52_19939.svg";
const imgUsers = "/frame-icons/52_19943.svg";
const imgBadgeCheck = "/frame-icons/52_19948.svg";
const imgWallet = "/frame-icons/52_19953.svg";
const imgDroplets = "/frame-icons/52_19957.svg";
const imgZap = "/frame-icons/52_19961.svg";
const imgHistory = "/frame-icons/52_19965.svg";
const imgMegaphone = "/frame-icons/52_19970.svg";
const imgWrench = "/frame-icons/52_19974.svg";
const imgFiles = "/frame-icons/52_19978.svg";
const imgChartNoAxesColumn = "/frame-icons/52_19983.svg";
const imgSettings = "/frame-icons/52_19987.svg";
const imgCircleUserRound = "/frame-icons/52_21129.svg";
const imgSearch = "/frame-icons/52_19999.svg";
const imgBell = "/frame-icons/52_20002.svg";
const imgInfo = "/frame-icons/52_21132.svg";

type PaymentStatusProps = {
  className?: string;
  status?: "Pending Approval";
};

function PaymentStatus({ className, status = "Pending Approval" }: PaymentStatusProps) {
  return (
    <div className={className || "bg-[var(--rm-surface-warning,#fffaeb)] content-stretch flex items-start overflow-clip px-[8px] py-[4px] relative rounded-[6px]"} data-node-id="17:1614">
      <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[11px] text-[color:var(--rm-text-warning,#92400e)] whitespace-nowrap" data-node-id="17:1613">
        Pending Approval
      </Copy>
    </div>
  );
}

export default function V2DesktopReviewRentPaymentLight() {
  return (
    <Region className="bg-[var(--rm-surface-background,#f7f8fa)] content-stretch flex items-start relative size-full" data-node-id="52:19924" data-name="V2 / Desktop — Review rent payment / Light">
      <Region className="bg-[var(--rm-surface-card,white)] border-[var(--rm-border-default,#e4e7ec)] border-r border-solid content-stretch flex flex-col gap-[22px] h-full items-start overflow-clip pb-[20px] pt-[28px] px-[16px] relative shrink-0 w-[240px]" data-node-id="52:19925" data-name="Persistent navigation">
        <Region caption="Rental Manager" className="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0" data-node-id="52:19926" data-name="Brand">
          <Region className="relative shrink-0 size-[26px]" data-node-id="52:19927" data-name="building-2">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBuilding2} />
          </Region>
          <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[17px] text-[color:var(--rm-text-primary,#17211b)] whitespace-nowrap" data-node-id="52:19928">
            Rental Manager
          </Copy>
        </Region>
        <Region caption="OWNER WORKSPACE Ananya Residences" className="[word-break:break-word] bg-[var(--rm-surface-inset,#f7f8fa)] content-stretch flex flex-col gap-[5px] items-start leading-[1.45] not-italic overflow-clip p-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="52:19929" data-name="Workspace identity">
          <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="52:19930">
            OWNER WORKSPACE
          </Copy>
          <Copy className="font-sans font-semibold relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="52:19931">
            Ananya Residences
          </Copy>
        </Region>
        <Region caption="Dashboard Houses Tenants Rent Approvals 3 Manual Payments Water Bills EB Bills Payment History Announcements Maintenance Documents Reports Settings" className="content-stretch flex flex-col gap-[3px] items-start overflow-clip relative shrink-0 w-full" data-node-id="52:19932" data-name="Destinations">
          <Region caption="Dashboard" className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="52:19933" data-name="Navigation group">
            <Region caption="Dashboard" className="bg-[var(--rm-surface-card,white)] content-stretch flex gap-[10px] h-[39px] items-center overflow-clip px-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="52:19934" data-name="Navigation item">
              <Region className="relative shrink-0 size-[18px]" data-node-id="52:19935" data-name="layout-dashboard">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLayoutDashboard} />
              </Region>
              <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[1.45] min-w-px not-italic relative text-[13px] text-[color:var(--rm-text-secondary,#667085)]" data-node-id="52:19936">
                Dashboard
              </Copy>
            </Region>
          </Region>
          <Region caption="Houses" className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="52:19937" data-name="Navigation group">
            <Region caption="Houses" className="bg-[var(--rm-surface-card,white)] content-stretch flex gap-[10px] h-[39px] items-center overflow-clip px-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="52:19938" data-name="Navigation item">
              <Region className="relative shrink-0 size-[18px]" data-node-id="52:19939" data-name="house">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHouse} />
              </Region>
              <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[1.45] min-w-px not-italic relative text-[13px] text-[color:var(--rm-text-secondary,#667085)]" data-node-id="52:19940">
                Houses
              </Copy>
            </Region>
          </Region>
          <Region caption="Tenants" className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="52:19941" data-name="Navigation group">
            <Region caption="Tenants" className="bg-[var(--rm-surface-card,white)] content-stretch flex gap-[10px] h-[39px] items-center overflow-clip px-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="52:19942" data-name="Navigation item">
              <Region className="relative shrink-0 size-[18px]" data-node-id="52:19943" data-name="users">
                <div className="absolute inset-[0_45%_55.56%_15%]">
                  <img alt="" className="block max-w-none size-full" src={imgUsers} />
                </div>
              </Region>
              <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[1.45] min-w-px not-italic relative text-[13px] text-[color:var(--rm-text-secondary,#667085)]" data-node-id="52:19944">
                Tenants
              </Copy>
            </Region>
          </Region>
          <Region caption="Rent Approvals 3" className="content-stretch flex flex-col gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="52:19945" data-name="Navigation group">
            <Region className="h-[8px] relative shrink-0 w-px" data-node-id="52:19946" data-name="Group separation" />
            <Region caption="Rent Approvals 3" className="bg-[var(--rm-surface-success,#eef7f0)] content-stretch flex gap-[10px] h-[39px] items-center overflow-clip px-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="52:19947" data-name="Navigation item">
              <Region className="relative shrink-0 size-[18px]" data-node-id="52:19948" data-name="badge-check">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBadgeCheck} />
              </Region>
              <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[1.45] min-w-px not-italic relative text-[13px] text-[color:var(--rm-brand-forest,#166534)]" data-node-id="52:19949">
                Rent Approvals
              </Copy>
              <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[13px] text-[color:var(--rm-text-warning,#92400e)] whitespace-nowrap" data-node-id="52:19950">
                3
              </Copy>
            </Region>
          </Region>
          <Region caption="Manual Payments" className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="52:19951" data-name="Navigation group">
            <Region caption="Manual Payments" className="bg-[var(--rm-surface-card,white)] content-stretch flex gap-[10px] h-[39px] items-center overflow-clip px-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="52:19952" data-name="Navigation item">
              <Region className="relative shrink-0 size-[18px]" data-node-id="52:19953" data-name="wallet">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgWallet} />
              </Region>
              <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[1.45] min-w-px not-italic relative text-[13px] text-[color:var(--rm-text-secondary,#667085)]" data-node-id="52:19954">
                Manual Payments
              </Copy>
            </Region>
          </Region>
          <Region caption="Water Bills" className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="52:19955" data-name="Navigation group">
            <Region caption="Water Bills" className="bg-[var(--rm-surface-card,white)] content-stretch flex gap-[10px] h-[39px] items-center overflow-clip px-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="52:19956" data-name="Navigation item">
              <Region className="relative shrink-0 size-[18px]" data-node-id="52:19957" data-name="droplets">
                <div className="absolute inset-[12%_55.56%_30.14%_0]">
                  <img alt="" className="block max-w-none size-full" src={imgDroplets} />
                </div>
              </Region>
              <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[1.45] min-w-px not-italic relative text-[13px] text-[color:var(--rm-text-secondary,#667085)]" data-node-id="52:19958">
                Water Bills
              </Copy>
            </Region>
          </Region>
          <Region caption="EB Bills" className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="52:19959" data-name="Navigation group">
            <Region caption="EB Bills" className="bg-[var(--rm-surface-card,white)] content-stretch flex gap-[10px] h-[39px] items-center overflow-clip px-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="52:19960" data-name="Navigation item">
              <Region className="relative shrink-0 size-[18px]" data-node-id="52:19961" data-name="zap">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgZap} />
              </Region>
              <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[1.45] min-w-px not-italic relative text-[13px] text-[color:var(--rm-text-secondary,#667085)]" data-node-id="52:19962">
                EB Bills
              </Copy>
            </Region>
          </Region>
          <Region caption="Payment History" className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="52:19963" data-name="Navigation group">
            <Region caption="Payment History" className="bg-[var(--rm-surface-card,white)] content-stretch flex gap-[10px] h-[39px] items-center overflow-clip px-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="52:19964" data-name="Navigation item">
              <Region className="relative shrink-0 size-[18px]" data-node-id="52:19965" data-name="history">
                <div className="absolute inset-[-4.72%]">
                  <img alt="" className="block max-w-none size-full" src={imgHistory} />
                </div>
              </Region>
              <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[1.45] min-w-px not-italic relative text-[13px] text-[color:var(--rm-text-secondary,#667085)]" data-node-id="52:19966">
                Payment History
              </Copy>
            </Region>
          </Region>
          <Region caption="Announcements" className="content-stretch flex flex-col gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="52:19967" data-name="Navigation group">
            <Region className="h-[8px] relative shrink-0 w-px" data-node-id="52:19968" data-name="Group separation" />
            <Region caption="Announcements" className="bg-[var(--rm-surface-card,white)] content-stretch flex gap-[10px] h-[39px] items-center overflow-clip px-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="52:19969" data-name="Navigation item">
              <Region className="relative shrink-0 size-[18px]" data-node-id="52:19970" data-name="megaphone">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMegaphone} />
              </Region>
              <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[1.45] min-w-px not-italic relative text-[13px] text-[color:var(--rm-text-secondary,#667085)]" data-node-id="52:19971">
                Announcements
              </Copy>
            </Region>
          </Region>
          <Region caption="Maintenance" className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="52:19972" data-name="Navigation group">
            <Region caption="Maintenance" className="bg-[var(--rm-surface-card,white)] content-stretch flex gap-[10px] h-[39px] items-center overflow-clip px-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="52:19973" data-name="Navigation item">
              <Region className="relative shrink-0 size-[18px]" data-node-id="52:19974" data-name="wrench">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgWrench} />
              </Region>
              <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[1.45] min-w-px not-italic relative text-[13px] text-[color:var(--rm-text-secondary,#667085)]" data-node-id="52:19975">
                Maintenance
              </Copy>
            </Region>
          </Region>
          <Region caption="Documents" className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="52:19976" data-name="Navigation group">
            <Region caption="Documents" className="bg-[var(--rm-surface-card,white)] content-stretch flex gap-[10px] h-[39px] items-center overflow-clip px-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="52:19977" data-name="Navigation item">
              <Region className="relative shrink-0 size-[18px]" data-node-id="52:19978" data-name="files">
                <div className="absolute bottom-1/4 left-[33.33%] right-0 top-0">
                  <img alt="" className="block max-w-none size-full" src={imgFiles} />
                </div>
              </Region>
              <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[1.45] min-w-px not-italic relative text-[13px] text-[color:var(--rm-text-secondary,#667085)]" data-node-id="52:19979">
                Documents
              </Copy>
            </Region>
          </Region>
          <Region caption="Reports" className="content-stretch flex flex-col gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="52:19980" data-name="Navigation group">
            <Region className="h-[8px] relative shrink-0 w-px" data-node-id="52:19981" data-name="Group separation" />
            <Region caption="Reports" className="bg-[var(--rm-surface-card,white)] content-stretch flex gap-[10px] h-[39px] items-center overflow-clip px-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="52:19982" data-name="Navigation item">
              <Region className="relative shrink-0 size-[18px]" data-node-id="52:19983" data-name="chart-no-axes-column">
                <div className="absolute inset-[0_-4.72%]">
                  <img alt="" className="block max-w-none size-full" src={imgChartNoAxesColumn} />
                </div>
              </Region>
              <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[1.45] min-w-px not-italic relative text-[13px] text-[color:var(--rm-text-secondary,#667085)]" data-node-id="52:19984">
                Reports
              </Copy>
            </Region>
          </Region>
          <Region caption="Settings" className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="52:19985" data-name="Navigation group">
            <Region caption="Settings" className="bg-[var(--rm-surface-card,white)] content-stretch flex gap-[10px] h-[39px] items-center overflow-clip px-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="52:19986" data-name="Navigation item">
              <Region className="relative shrink-0 size-[18px]" data-node-id="52:19987" data-name="settings">
                <div className="absolute inset-[34.97%_33.25%]">
                  <img alt="" className="block max-w-none size-full" src={imgSettings} />
                </div>
              </Region>
              <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[1.45] min-w-px not-italic relative text-[13px] text-[color:var(--rm-text-secondary,#667085)]" data-node-id="52:19988">
                Settings
              </Copy>
            </Region>
          </Region>
        </Region>
        <Region className="flex-[1_0_0] min-h-px relative w-full" data-node-id="52:19989" data-name="Flexible space" />
        <Region caption="Meera Shah Property owner" className="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0" data-node-id="52:19990" data-name="Owner identity">
          <Region className="relative shrink-0 size-[20px]" data-node-id="52:21129" data-name="circle-user-round">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCircleUserRound} />
          </Region>
          <Region caption="Meera Shah Property owner" className="[word-break:break-word] content-stretch flex flex-col gap-[3px] items-start leading-[1.45] not-italic overflow-clip relative shrink-0" data-node-id="52:19992" data-name="Profile">
            <Copy className="font-sans font-semibold relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="52:19993">
              Meera Shah
            </Copy>
            <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="52:19994">
              Property owner
            </Copy>
          </Region>
        </Region>
      </Region>
      <Region className="content-stretch flex flex-[1_0_0] flex-col h-full items-start min-w-px relative" data-node-id="52:19995" data-name="Workspace">
        <Region caption="Ananya Residences Search your workspace ⌘ K MS" className="bg-[var(--rm-surface-card,white)] border-[var(--rm-border-default,#e4e7ec)] border-b border-solid content-stretch flex gap-[24px] h-[72px] items-center overflow-clip px-[32px] relative shrink-0 w-full" data-node-id="52:19996" data-name="Workspace toolbar">
          <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[1.45] min-w-px not-italic relative text-[13px] text-[color:var(--rm-text-primary,#17211b)]" data-node-id="52:19997">
            Ananya Residences
          </Copy>
          <Region caption="Search your workspace ⌘ K" className="bg-[var(--rm-surface-inset,#f7f8fa)] content-stretch flex gap-[10px] h-[36px] items-center overflow-clip px-[12px] relative rounded-[8px] shrink-0 w-[280px]" data-node-id="52:19998" data-name="Workspace search">
            <Region className="relative shrink-0 size-[16px]" data-node-id="52:19999" data-name="search">
              <div className="absolute inset-[0_11.11%_11.11%_0]">
                <img alt="" className="block max-w-none size-full" src={imgSearch} />
              </div>
            </Region>
            <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-normal leading-[1.45] min-w-px not-italic relative text-[12px] text-[color:var(--rm-text-secondary,#667085)]" data-node-id="52:20000">
              Search your workspace
            </Copy>
            <Copy className="[word-break:break-word] font-sans font-normal leading-[1.45] not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="52:20001">
              ⌘ K
            </Copy>
          </Region>
          <Region className="relative shrink-0 size-[20px]" data-node-id="52:20002" data-name="bell">
            <div className="absolute bottom-1/4 left-0 right-0 top-0">
              <img alt="" className="block max-w-none size-full" src={imgBell} />
            </div>
          </Region>
          <Region caption="MS" className="bg-[var(--rm-surface-success,#eef7f0)] content-stretch flex items-center justify-center overflow-clip relative rounded-[100px] shrink-0 size-[36px]" data-node-id="52:20003" data-name="Profile">
            <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[13px] text-[color:var(--rm-brand-forest,#166534)] whitespace-nowrap" data-node-id="52:20004">
              MS
            </Copy>
          </Region>
        </Region>
        <Region className="content-stretch flex flex-[1_0_0] flex-col gap-[20px] items-start min-h-px p-[28px] relative w-full" data-node-id="52:20005" data-name="Page content">
          <Region caption="Review rent payment Rent approvals / F2 · Priya Raman · October 2026 · Owner only" className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-node-id="52:20006" data-name="Page introduction">
            <Region caption="Review rent payment Rent approvals / F2 · Priya Raman · October 2026 · Owner only" className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[1.45] min-w-px not-italic overflow-clip relative" data-node-id="52:20007" data-name="Heading">
              <Copy className="font-sans font-semibold relative shrink-0 text-[24px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="52:20008">
                Review rent payment
              </Copy>
              <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="52:20009">
                Rent approvals / F2 · Priya Raman · October 2026 · Owner only
              </Copy>
            </Region>
          </Region>
          <Region className="content-stretch flex gap-[20px] items-start overflow-clip relative shrink-0 w-full" data-node-id="52:20010" data-name="Review workspace">
            <Region className="[word-break:break-word] content-stretch flex flex-col gap-[14px] items-start leading-[1.45] not-italic overflow-clip relative shrink-0 w-[220px]" data-node-id="52:20011" data-name="Queue context">
              <Region className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex flex-col gap-[12px] items-start overflow-clip p-[14px] relative rounded-[12px] shrink-0 w-full" data-node-id="52:20012" data-name="Pending queue · 3">
                <Copy className="font-sans font-semibold relative shrink-0 text-[16px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="52:20013">
                  Pending queue · 3
                </Copy>
                <Region caption="F2 · Priya Raman October 2026 · UPI ₹9,000 Pending Approval" className="bg-[var(--rm-surface-success,#eef7f0)] content-stretch flex flex-col gap-[5px] items-start overflow-clip p-[10px] relative rounded-[8px] shrink-0 w-full" data-node-id="52:20014" data-name="Queue submission">
                  <Copy className="font-sans font-semibold relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="52:20015">
                    F2 · Priya Raman
                  </Copy>
                  <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="52:20016">
                    October 2026 · UPI
                  </Copy>
                  <Copy className="font-sans font-semibold relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="52:20017">
                    ₹9,000
                  </Copy>
                  <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-warning,#92400e)] w-full" data-node-id="52:20018">
                    Pending Approval
                  </Copy>
                </Region>
                <Region caption="F3 · Karthik Selvan October 2026 · UPI ₹8,000 Pending Approval" className="bg-[var(--rm-surface-inset,#f7f8fa)] content-stretch flex flex-col gap-[5px] items-start overflow-clip p-[10px] relative rounded-[8px] shrink-0 w-full" data-node-id="52:20019" data-name="Queue submission">
                  <Copy className="font-sans font-semibold relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="52:20020">
                    F3 · Karthik Selvan
                  </Copy>
                  <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="52:20021">
                    October 2026 · UPI
                  </Copy>
                  <Copy className="font-sans font-semibold relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="52:20022">
                    ₹8,000
                  </Copy>
                  <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-warning,#92400e)] w-full" data-node-id="52:20023">
                    Pending Approval
                  </Copy>
                </Region>
                <Region caption="S1 · Meena Subramanian October 2026 · UPI ₹10,000 Pending Approval" className="bg-[var(--rm-surface-inset,#f7f8fa)] content-stretch flex flex-col gap-[5px] items-start overflow-clip p-[10px] relative rounded-[8px] shrink-0 w-full" data-node-id="52:20024" data-name="Queue submission">
                  <Copy className="font-sans font-semibold relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="52:20025">
                    S1 · Meena Subramanian
                  </Copy>
                  <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="52:20026">
                    October 2026 · UPI
                  </Copy>
                  <Copy className="font-sans font-semibold relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="52:20027">
                    ₹10,000
                  </Copy>
                  <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-warning,#92400e)] w-full" data-node-id="52:20028">
                    Pending Approval
                  </Copy>
                </Region>
                <Region caption="Pending total ₹27,000" className="border-[var(--rm-border-default,#e4e7ec)] border-b border-solid content-stretch flex gap-[12px] items-start overflow-clip py-[8px] relative shrink-0 w-full" data-node-id="52:20029" data-name="Financial fact">
                  <Copy className="flex-[1_0_0] font-sans font-normal min-w-px relative text-[12px] text-[color:var(--rm-text-secondary,#667085)]" data-node-id="52:20030">
                    Pending total
                  </Copy>
                  <Copy className="font-sans font-semibold relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] text-right whitespace-nowrap" data-node-id="52:20031">
                    ₹27,000
                  </Copy>
                </Region>
              </Region>
              <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="52:20032">
                Tenant submissions are not received rent until approved.
              </Copy>
            </Region>
            <Region className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px overflow-clip relative" data-node-id="52:20033" data-name="Evidence workspace">
              <Region className="[word-break:break-word] bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex flex-col gap-[16px] items-start not-italic overflow-clip p-[20px] relative rounded-[12px] shrink-0 w-full" data-node-id="52:20034" data-name="Submitted payment evidence">
                <Region caption="F2_Oct_UPI.png View proof ↗" className="content-stretch flex font-sans font-semibold items-start justify-between overflow-clip relative shrink-0 w-full" data-node-id="52:20035" data-name="Attachment toolbar">
                  <Copy className="flex-[1_0_0] leading-[1.45] min-w-px relative text-[13px] text-[color:var(--rm-text-primary,#17211b)]" data-node-id="52:20036">
                    F2_Oct_UPI.png
                  </Copy>
                  <Copy className="leading-[normal] relative shrink-0 text-[12px] text-[color:var(--rm-brand-forest,#166534)] whitespace-nowrap" data-node-id="52:20037">
                    View proof ↗
                  </Copy>
                </Region>
                <Region className="bg-[var(--rm-surface-inset,#f7f8fa)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex flex-col gap-[12px] items-center justify-center leading-[1.45] min-h-[282px] overflow-clip p-[24px] relative rounded-[8px] shrink-0 text-center w-full" data-node-id="52:20038" data-name="Fictional payment proof">
                  <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="52:20039">
                    FICTIONAL PROOF · DESIGN SAMPLE
                  </Copy>
                  <Copy className="font-sans font-semibold relative shrink-0 text-[24px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="52:20040">
                    ₹9,000
                  </Copy>
                  <Copy className="font-sans font-semibold relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="52:20041">
                    Transfer to Ananya Residences
                  </Copy>
                  <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="52:20042">
                    UPI · 18 Oct 2026 · 10:42 AM
                  </Copy>
                  <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="52:20043">
                    UTR 628410629031
                  </Copy>
                  <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="52:20044">
                    Generic recreated evidence · no provider verification
                  </Copy>
                </Region>
                <Copy className="font-sans font-normal leading-[1.45] relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="52:20045">
                  Submitted 18 Oct 2026 · 10:44 AM · Tenant submission
                </Copy>
              </Region>
              <Region caption="Compare this proof with the actual receipt. A screenshot alone is not bank verification." className="bg-[var(--rm-surface-warning,#fffaeb)] content-stretch flex gap-[8px] items-start overflow-clip p-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="52:20046" data-name="Receipt guidance">
                <Region className="relative shrink-0 size-[16px]" data-node-id="52:21132" data-name="info">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInfo} />
                </Region>
                <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-normal leading-[1.45] min-w-px not-italic relative text-[12px] text-[color:var(--rm-text-warning,#92400e)]" data-node-id="52:20048">
                  Compare this proof with the actual receipt. A screenshot alone is not bank verification.
                </Copy>
              </Region>
              <Region caption="Submission details Payment origin Tenant submission Method UPI UTR / reference 628410629031" className="[word-break:break-word] bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex flex-col gap-[12px] items-start leading-[1.45] not-italic overflow-clip p-[16px] relative rounded-[12px] shrink-0 w-full" data-node-id="52:20049" data-name="Submission details">
                <Copy className="font-sans font-semibold relative shrink-0 text-[16px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="52:20050">
                  Submission details
                </Copy>
                <Region caption="Payment origin Tenant submission" className="border-[var(--rm-border-default,#e4e7ec)] border-b border-solid content-stretch flex gap-[12px] items-start overflow-clip py-[8px] relative shrink-0 w-full" data-node-id="52:20051" data-name="Financial fact">
                  <Copy className="flex-[1_0_0] font-sans font-normal min-w-px relative text-[12px] text-[color:var(--rm-text-secondary,#667085)]" data-node-id="52:20052">
                    Payment origin
                  </Copy>
                  <Copy className="font-sans font-semibold relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] text-right whitespace-nowrap" data-node-id="52:20053">
                    Tenant submission
                  </Copy>
                </Region>
                <Region caption="Method UPI" className="border-[var(--rm-border-default,#e4e7ec)] border-b border-solid content-stretch flex gap-[12px] items-start overflow-clip py-[8px] relative shrink-0 w-full" data-node-id="52:20054" data-name="Financial fact">
                  <Copy className="flex-[1_0_0] font-sans font-normal min-w-px relative text-[12px] text-[color:var(--rm-text-secondary,#667085)]" data-node-id="52:20055">
                    Method
                  </Copy>
                  <Copy className="font-sans font-semibold relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] text-right whitespace-nowrap" data-node-id="52:20056">
                    UPI
                  </Copy>
                </Region>
                <Region caption="UTR / reference 628410629031" className="border-[var(--rm-border-default,#e4e7ec)] border-b border-solid content-stretch flex gap-[12px] items-start overflow-clip py-[8px] relative shrink-0 w-full" data-node-id="52:20057" data-name="Financial fact">
                  <Copy className="flex-[1_0_0] font-sans font-normal min-w-px relative text-[12px] text-[color:var(--rm-text-secondary,#667085)]" data-node-id="52:20058">
                    UTR / reference
                  </Copy>
                  <Copy className="font-sans font-semibold relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] text-right whitespace-nowrap" data-node-id="52:20059">
                    628410629031
                  </Copy>
                </Region>
              </Region>
            </Region>
            <Region className="content-stretch flex flex-col gap-[16px] items-start overflow-clip relative shrink-0 w-[340px]" data-node-id="52:20060" data-name="Payment context and decision">
              <Region caption="F2 · Rent context Monthly rent ₹9,000 Received this month ₹0 Outstanding before review ₹9,000 September rent ₹9,000 September approved · 03 Sep 2026" className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex flex-col gap-[12px] items-start overflow-clip p-[16px] relative rounded-[12px] shrink-0 w-full" data-node-id="52:20061" data-name="F2 · Rent context">
                <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] min-w-full not-italic relative shrink-0 text-[16px] text-[color:var(--rm-text-primary,#17211b)] w-[min-content]" data-node-id="52:20062">
                  F2 · Rent context
                </Copy>
                <PaymentStatus className="bg-[var(--rm-surface-warning,#fffaeb)] content-stretch flex items-start overflow-clip px-[8px] py-[4px] relative rounded-[6px] shrink-0" />
                <Region caption="Monthly rent ₹9,000" className="[word-break:break-word] border-[var(--rm-border-default,#e4e7ec)] border-b border-solid content-stretch flex gap-[12px] items-start leading-[1.45] not-italic overflow-clip py-[8px] relative shrink-0 w-full" data-node-id="52:20066" data-name="Financial fact">
                  <Copy className="flex-[1_0_0] font-sans font-normal min-w-px relative text-[12px] text-[color:var(--rm-text-secondary,#667085)]" data-node-id="52:20067">
                    Monthly rent
                  </Copy>
                  <Copy className="font-sans font-semibold relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] text-right whitespace-nowrap" data-node-id="52:20068">
                    ₹9,000
                  </Copy>
                </Region>
                <Region caption="Received this month ₹0" className="[word-break:break-word] border-[var(--rm-border-default,#e4e7ec)] border-b border-solid content-stretch flex gap-[12px] items-start leading-[1.45] not-italic overflow-clip py-[8px] relative shrink-0 w-full" data-node-id="52:20069" data-name="Financial fact">
                  <Copy className="flex-[1_0_0] font-sans font-normal min-w-px relative text-[12px] text-[color:var(--rm-text-secondary,#667085)]" data-node-id="52:20070">
                    Received this month
                  </Copy>
                  <Copy className="font-sans font-semibold relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] text-right whitespace-nowrap" data-node-id="52:20071">
                    ₹0
                  </Copy>
                </Region>
                <Region caption="Outstanding before review ₹9,000" className="[word-break:break-word] border-[var(--rm-border-default,#e4e7ec)] border-b border-solid content-stretch flex gap-[12px] items-start leading-[1.45] not-italic overflow-clip py-[8px] relative shrink-0 w-full" data-node-id="52:20072" data-name="Financial fact">
                  <Copy className="flex-[1_0_0] font-sans font-normal min-w-px relative text-[12px] text-[color:var(--rm-text-secondary,#667085)]" data-node-id="52:20073">
                    Outstanding before review
                  </Copy>
                  <Copy className="font-sans font-semibold relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] text-right whitespace-nowrap" data-node-id="52:20074">
                    ₹9,000
                  </Copy>
                </Region>
                <Region caption="September rent ₹9,000" className="[word-break:break-word] border-[var(--rm-border-default,#e4e7ec)] border-b border-solid content-stretch flex gap-[12px] items-start leading-[1.45] not-italic overflow-clip py-[8px] relative shrink-0 w-full" data-node-id="52:20075" data-name="Financial fact">
                  <Copy className="flex-[1_0_0] font-sans font-normal min-w-px relative text-[12px] text-[color:var(--rm-text-secondary,#667085)]" data-node-id="52:20076">
                    September rent
                  </Copy>
                  <Copy className="font-sans font-semibold relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] text-right whitespace-nowrap" data-node-id="52:20077">
                    ₹9,000
                  </Copy>
                </Region>
                <Copy className="[word-break:break-word] font-sans font-normal leading-[1.45] min-w-full not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-[min-content]" data-node-id="52:20078">
                  September approved · 03 Sep 2026
                </Copy>
              </Region>
              <Region className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex flex-col gap-[12px] items-start overflow-clip p-[16px] relative rounded-[12px] shrink-0 w-full" data-node-id="52:20079" data-name="Review decision">
                <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[16px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="52:20080">
                  Review decision
                </Copy>
                <Copy className="[word-break:break-word] font-sans font-normal leading-[1.45] not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="52:20081">
                  Approve only after checking actual receipt. Continue to confirmation before approval.
                </Copy>
                <Region caption="Approve ₹9,000 →" className="bg-[var(--rm-brand-forest,#166534)] border border-[var(--rm-brand-forest,#166534)] border-solid content-stretch flex h-[48px] items-center justify-center min-h-[48px] overflow-clip px-[16px] py-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="52:20082" data-name="Action">
                  <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[normal] min-w-px not-italic relative text-[14px] text-[color:var(--rm-text-on-destructive,white)] text-center" data-node-id="I52:20082;17:1585">
                    Approve ₹9,000 →
                  </Copy>
                </Region>
                <Region caption="If rejecting · reason shown to tenant (required) The screenshot does not show a completed transfer. Please check the final status in your UPI app." className="content-stretch flex flex-col gap-[6px] items-start overflow-clip relative shrink-0 w-full" data-node-id="52:20084" data-name="Rejection reason">
                  <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="52:20085">
                    If rejecting · reason shown to tenant (required)
                  </Copy>
                  <Region caption="The screenshot does not show a completed transfer. Please check the final status in your UPI app." className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-strong,#cbd5e1)] border-solid content-stretch flex flex-col items-start overflow-clip p-[10px] relative rounded-[8px] shrink-0 w-full" data-node-id="52:20086" data-name="Reason input">
                    <Copy className="[word-break:break-word] font-sans font-normal leading-[1.45] not-italic relative shrink-0 text-[14px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="52:20087">
                      The screenshot does not show a completed transfer. Please check the final status in your UPI app.
                    </Copy>
                  </Region>
                </Region>
                <Region caption="Reject with reason" className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-strong,#cbd5e1)] border-solid content-stretch flex h-[48px] items-center justify-center min-h-[48px] overflow-clip px-[16px] py-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="52:20088" data-name="Action">
                  <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[normal] min-w-px not-italic relative text-[14px] text-[color:var(--rm-brand-forest,#166534)] text-center" data-node-id="I52:20088;17:1588">
                    Reject with reason
                  </Copy>
                </Region>
                <Copy className="[word-break:break-word] font-sans font-normal leading-[1.45] not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="52:20091">
                  No decision recorded. F2 remains Pending Approval.
                </Copy>
              </Region>
            </Region>
          </Region>
        </Region>
      </Region>
    </Region>
  );
}
