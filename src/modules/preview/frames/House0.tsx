import { Region, Copy } from '../ScreenControls'
const imgBuilding2 = "/frame-icons/41_14466.svg";
const imgLayoutDashboard = "/frame-icons/41_14469.svg";
const imgHouse = "/frame-icons/41_14472.svg";
const imgUsers = "/frame-icons/41_14475.svg";
const imgBadgeCheck = "/frame-icons/41_14478.svg";
const imgWallet = "/frame-icons/41_14481.svg";
const imgDroplets = "/frame-icons/41_14484.svg";
const imgZap = "/frame-icons/41_14487.svg";
const imgHistory = "/frame-icons/41_14490.svg";
const imgMegaphone = "/frame-icons/41_14493.svg";
const imgWrench = "/frame-icons/41_14496.svg";
const imgFiles = "/frame-icons/41_14499.svg";
const imgChartNoAxesColumn = "/frame-icons/41_14502.svg";
const imgSettings = "/frame-icons/41_14505.svg";
const imgCircleUserRound = "/frame-icons/41_14508.svg";
const imgSearch = "/frame-icons/41_14511.svg";
const imgBell = "/frame-icons/41_14514.svg";
const imgFileText = "/frame-icons/41_14517.svg";
const imgImage = "/frame-icons/41_14520.svg";
const imgContactRound = "/frame-icons/41_14523.svg";
const imgMegaphone1 = "/frame-icons/41_14526.svg";

type PaymentStatusProps = {
  className?: string;
  status?: "Paid";
};

function PaymentStatus({ className, status = "Paid" }: PaymentStatusProps) {
  return (
    <div className={className || "bg-[var(--rm-surface-success,#eef7f0)] content-stretch flex items-start overflow-clip px-[8px] py-[4px] relative rounded-[6px]"} data-node-id="17:1605">
      <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[11px] text-[color:var(--rm-brand-forest,#166534)] whitespace-nowrap" data-node-id="17:1604">
        Paid
      </Copy>
    </div>
  );
}

export default function V2DesktopF1HouseDetailsLight() {
  return (
    <Region className="bg-[var(--rm-surface-background,#f7f8fa)] content-stretch flex items-start relative size-full" data-node-id="41:13807" data-name="V2 / Desktop — F1 House details / Light">
      <Region className="bg-[var(--rm-surface-card,white)] border-[var(--rm-border-default,#e4e7ec)] border-r border-solid content-stretch flex flex-col gap-[22px] h-full items-start overflow-clip pb-[20px] pt-[28px] px-[16px] relative shrink-0 w-[240px]" data-node-id="41:13808" data-name="Persistent navigation">
        <Region caption="Rental Manager" className="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0" data-node-id="41:13809" data-name="Brand">
          <Region className="relative shrink-0 size-[26px]" data-node-id="41:14466" data-name="building-2">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBuilding2} />
          </Region>
          <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[17px] text-[color:var(--rm-text-primary,#17211b)] whitespace-nowrap" data-node-id="41:13811">
            Rental Manager
          </Copy>
        </Region>
        <Region caption="OWNER WORKSPACE Ananya Residences" className="[word-break:break-word] bg-[var(--rm-surface-inset,#f7f8fa)] content-stretch flex flex-col gap-[5px] items-start leading-[1.45] not-italic overflow-clip p-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="41:13812" data-name="Workspace identity">
          <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="41:13813">
            OWNER WORKSPACE
          </Copy>
          <Copy className="font-sans font-semibold relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="41:13814">
            Ananya Residences
          </Copy>
        </Region>
        <Region caption="Dashboard Houses Tenants Rent Approvals 3 Manual Payments Water Bills EB Bills Payment History Announcements Maintenance Documents Reports Settings" className="content-stretch flex flex-col gap-[3px] items-start overflow-clip relative shrink-0 w-full" data-node-id="41:13815" data-name="Destinations">
          <Region caption="Dashboard" className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="41:13816" data-name="Navigation group">
            <Region caption="Dashboard" className="bg-[var(--rm-surface-card,white)] content-stretch flex gap-[10px] h-[39px] items-center overflow-clip px-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="41:13817" data-name="Navigation item">
              <Region className="relative shrink-0 size-[18px]" data-node-id="41:14469" data-name="layout-dashboard">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLayoutDashboard} />
              </Region>
              <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[1.45] min-w-px not-italic relative text-[13px] text-[color:var(--rm-text-secondary,#667085)]" data-node-id="41:13819">
                Dashboard
              </Copy>
            </Region>
          </Region>
          <Region caption="Houses" className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="41:13820" data-name="Navigation group">
            <Region caption="Houses" className="bg-[var(--rm-surface-success,#eef7f0)] content-stretch flex gap-[10px] h-[39px] items-center overflow-clip px-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="41:13821" data-name="Navigation item">
              <Region className="relative shrink-0 size-[18px]" data-node-id="41:14472" data-name="house">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHouse} />
              </Region>
              <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[1.45] min-w-px not-italic relative text-[13px] text-[color:var(--rm-brand-forest,#166534)]" data-node-id="41:13823">
                Houses
              </Copy>
            </Region>
          </Region>
          <Region caption="Tenants" className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="41:13824" data-name="Navigation group">
            <Region caption="Tenants" className="bg-[var(--rm-surface-card,white)] content-stretch flex gap-[10px] h-[39px] items-center overflow-clip px-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="41:13825" data-name="Navigation item">
              <Region className="relative shrink-0 size-[18px]" data-node-id="41:14475" data-name="users">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgUsers} />
              </Region>
              <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[1.45] min-w-px not-italic relative text-[13px] text-[color:var(--rm-text-secondary,#667085)]" data-node-id="41:13827">
                Tenants
              </Copy>
            </Region>
          </Region>
          <Region caption="Rent Approvals 3" className="content-stretch flex flex-col gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="41:13828" data-name="Navigation group">
            <Region className="h-[8px] relative shrink-0 w-[100px]" data-node-id="41:13829" data-name="Group separation" />
            <Region caption="Rent Approvals 3" className="bg-[var(--rm-surface-card,white)] content-stretch flex gap-[10px] h-[39px] items-center overflow-clip px-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="41:13830" data-name="Navigation item">
              <Region className="relative shrink-0 size-[18px]" data-node-id="41:14478" data-name="badge-check">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBadgeCheck} />
              </Region>
              <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[1.45] min-w-px not-italic relative text-[13px] text-[color:var(--rm-text-secondary,#667085)]" data-node-id="41:13832">
                Rent Approvals
              </Copy>
              <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-warning,#92400e)] whitespace-nowrap" data-node-id="41:13833">
                3
              </Copy>
            </Region>
          </Region>
          <Region caption="Manual Payments" className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="41:13834" data-name="Navigation group">
            <Region caption="Manual Payments" className="bg-[var(--rm-surface-card,white)] content-stretch flex gap-[10px] h-[39px] items-center overflow-clip px-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="41:13835" data-name="Navigation item">
              <Region className="relative shrink-0 size-[18px]" data-node-id="41:14481" data-name="wallet">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgWallet} />
              </Region>
              <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[1.45] min-w-px not-italic relative text-[13px] text-[color:var(--rm-text-secondary,#667085)]" data-node-id="41:13837">
                Manual Payments
              </Copy>
            </Region>
          </Region>
          <Region caption="Water Bills" className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="41:13838" data-name="Navigation group">
            <Region caption="Water Bills" className="bg-[var(--rm-surface-card,white)] content-stretch flex gap-[10px] h-[39px] items-center overflow-clip px-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="41:13839" data-name="Navigation item">
              <Region className="relative shrink-0 size-[18px]" data-node-id="41:14484" data-name="droplets">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDroplets} />
              </Region>
              <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[1.45] min-w-px not-italic relative text-[13px] text-[color:var(--rm-text-secondary,#667085)]" data-node-id="41:13841">
                Water Bills
              </Copy>
            </Region>
          </Region>
          <Region caption="EB Bills" className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="41:13842" data-name="Navigation group">
            <Region caption="EB Bills" className="bg-[var(--rm-surface-card,white)] content-stretch flex gap-[10px] h-[39px] items-center overflow-clip px-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="41:13843" data-name="Navigation item">
              <Region className="relative shrink-0 size-[18px]" data-node-id="41:14487" data-name="zap">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgZap} />
              </Region>
              <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[1.45] min-w-px not-italic relative text-[13px] text-[color:var(--rm-text-secondary,#667085)]" data-node-id="41:13845">
                EB Bills
              </Copy>
            </Region>
          </Region>
          <Region caption="Payment History" className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="41:13846" data-name="Navigation group">
            <Region caption="Payment History" className="bg-[var(--rm-surface-card,white)] content-stretch flex gap-[10px] h-[39px] items-center overflow-clip px-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="41:13847" data-name="Navigation item">
              <Region className="relative shrink-0 size-[18px]" data-node-id="41:14490" data-name="history">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHistory} />
              </Region>
              <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[1.45] min-w-px not-italic relative text-[13px] text-[color:var(--rm-text-secondary,#667085)]" data-node-id="41:13849">
                Payment History
              </Copy>
            </Region>
          </Region>
          <Region caption="Announcements" className="content-stretch flex flex-col gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="41:13850" data-name="Navigation group">
            <Region className="h-[8px] relative shrink-0 w-[100px]" data-node-id="41:13851" data-name="Group separation" />
            <Region caption="Announcements" className="bg-[var(--rm-surface-card,white)] content-stretch flex gap-[10px] h-[39px] items-center overflow-clip px-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="41:13852" data-name="Navigation item">
              <Region className="relative shrink-0 size-[18px]" data-node-id="41:14493" data-name="megaphone">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMegaphone} />
              </Region>
              <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[1.45] min-w-px not-italic relative text-[13px] text-[color:var(--rm-text-secondary,#667085)]" data-node-id="41:13854">
                Announcements
              </Copy>
            </Region>
          </Region>
          <Region caption="Maintenance" className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="41:13855" data-name="Navigation group">
            <Region caption="Maintenance" className="bg-[var(--rm-surface-card,white)] content-stretch flex gap-[10px] h-[39px] items-center overflow-clip px-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="41:13856" data-name="Navigation item">
              <Region className="relative shrink-0 size-[18px]" data-node-id="41:14496" data-name="wrench">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgWrench} />
              </Region>
              <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[1.45] min-w-px not-italic relative text-[13px] text-[color:var(--rm-text-secondary,#667085)]" data-node-id="41:13858">
                Maintenance
              </Copy>
            </Region>
          </Region>
          <Region caption="Documents" className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="41:13859" data-name="Navigation group">
            <Region caption="Documents" className="bg-[var(--rm-surface-card,white)] content-stretch flex gap-[10px] h-[39px] items-center overflow-clip px-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="41:13860" data-name="Navigation item">
              <Region className="relative shrink-0 size-[18px]" data-node-id="41:14499" data-name="files">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFiles} />
              </Region>
              <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[1.45] min-w-px not-italic relative text-[13px] text-[color:var(--rm-text-secondary,#667085)]" data-node-id="41:13862">
                Documents
              </Copy>
            </Region>
          </Region>
          <Region caption="Reports" className="content-stretch flex flex-col gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="41:13863" data-name="Navigation group">
            <Region className="h-[8px] relative shrink-0 w-[100px]" data-node-id="41:13864" data-name="Group separation" />
            <Region caption="Reports" className="bg-[var(--rm-surface-card,white)] content-stretch flex gap-[10px] h-[39px] items-center overflow-clip px-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="41:13865" data-name="Navigation item">
              <Region className="relative shrink-0 size-[18px]" data-node-id="41:14502" data-name="chart-no-axes-column">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChartNoAxesColumn} />
              </Region>
              <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[1.45] min-w-px not-italic relative text-[13px] text-[color:var(--rm-text-secondary,#667085)]" data-node-id="41:13867">
                Reports
              </Copy>
            </Region>
          </Region>
          <Region caption="Settings" className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="41:13868" data-name="Navigation group">
            <Region caption="Settings" className="bg-[var(--rm-surface-card,white)] content-stretch flex gap-[10px] h-[39px] items-center overflow-clip px-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="41:13869" data-name="Navigation item">
              <Region className="relative shrink-0 size-[18px]" data-node-id="41:14505" data-name="settings">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSettings} />
              </Region>
              <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[1.45] min-w-px not-italic relative text-[13px] text-[color:var(--rm-text-secondary,#667085)]" data-node-id="41:13871">
                Settings
              </Copy>
            </Region>
          </Region>
        </Region>
        <Region className="flex-[1_0_0] min-h-px relative w-full" data-node-id="41:13872" data-name="Flexible space" />
        <Region caption="Meera Shah Property owner" className="content-stretch flex gap-[12px] items-center overflow-clip py-[4px] relative shrink-0 w-full" data-node-id="41:13873" data-name="Record">
          <Region className="relative shrink-0 size-[20px]" data-node-id="41:14508" data-name="circle-user-round">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCircleUserRound} />
          </Region>
          <Region caption="Meera Shah Property owner" className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[3px] items-start leading-[1.45] min-w-px not-italic overflow-clip relative" data-node-id="41:13875" data-name="Record information">
            <Copy className="font-sans font-semibold relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="41:13876">
              Meera Shah
            </Copy>
            <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="41:13877">
              Property owner
            </Copy>
          </Region>
        </Region>
      </Region>
      <Region className="content-stretch flex flex-[1_0_0] flex-col h-full items-start min-w-px relative" data-node-id="41:13878" data-name="Workspace">
        <Region caption="Ananya Residences Search your workspace ⌘ K MS" className="bg-[var(--rm-surface-card,white)] border-[var(--rm-border-default,#e4e7ec)] border-b border-solid content-stretch flex gap-[24px] h-[72px] items-center overflow-clip px-[32px] relative shrink-0 w-full" data-node-id="41:13879" data-name="Workspace toolbar">
          <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[1.45] min-w-px not-italic relative text-[13px] text-[color:var(--rm-text-primary,#17211b)]" data-node-id="41:13880">
            Ananya Residences
          </Copy>
          <Region caption="Search your workspace ⌘ K" className="bg-[var(--rm-surface-inset,#f7f8fa)] content-stretch flex gap-[10px] h-[36px] items-center overflow-clip px-[12px] relative rounded-[8px] shrink-0 w-[280px]" data-node-id="41:13881" data-name="Workspace search">
            <Region className="relative shrink-0 size-[16px]" data-node-id="41:14511" data-name="search">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSearch} />
            </Region>
            <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-normal leading-[1.45] min-w-px not-italic relative text-[12px] text-[color:var(--rm-text-secondary,#667085)]" data-node-id="41:13883">
              Search your workspace
            </Copy>
            <Copy className="[word-break:break-word] font-sans font-normal leading-[1.45] not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="41:13884">
              ⌘ K
            </Copy>
          </Region>
          <Region className="relative shrink-0 size-[20px]" data-node-id="41:14514" data-name="bell">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBell} />
          </Region>
          <Region caption="MS" className="bg-[var(--rm-surface-success,#eef7f0)] content-stretch flex items-center justify-center overflow-clip relative rounded-[100px] shrink-0 size-[36px]" data-node-id="41:13886" data-name="Profile">
            <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--rm-brand-forest,#166534)] whitespace-nowrap" data-node-id="41:13887">
              MS
            </Copy>
          </Region>
        </Region>
        <Region className="content-stretch flex flex-[1_0_0] flex-col gap-[20px] items-start min-h-px p-[28px] relative w-full" data-node-id="41:13888" data-name="Page content">
          <Region caption="Houses / F1 House F1 Ananya Residences · Occupied · ₹8,500 / month Edit house" className="content-stretch flex flex-col gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="41:13889" data-name="Record heading">
            <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[13px] text-[color:var(--rm-brand-forest,#166534)] whitespace-nowrap" data-node-id="41:13890">
              Houses / F1
            </Copy>
            <Region caption="House F1 Ananya Residences · Occupied · ₹8,500 / month Edit house" className="content-stretch flex gap-[24px] items-center overflow-clip relative shrink-0 w-full" data-node-id="41:13891" data-name="Page heading">
              <Region caption="House F1 Ananya Residences · Occupied · ₹8,500 / month" className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[1.45] min-w-px not-italic overflow-clip relative" data-node-id="41:13892" data-name="Heading">
                <Copy className="font-sans font-semibold relative shrink-0 text-[24px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="41:13893">
                  House F1
                </Copy>
                <Copy className="font-sans font-normal relative shrink-0 text-[14px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="41:13894">
                  Ananya Residences · Occupied · ₹8,500 / month
                </Copy>
              </Region>
              <Region caption="Edit house" className="bg-[var(--rm-brand-forest,#166534)] border border-[var(--rm-brand-forest,#166534)] border-solid content-stretch flex h-[48px] items-center justify-center min-h-[48px] overflow-clip px-[16px] py-[12px] relative rounded-[8px] shrink-0 w-[104px]" data-node-id="41:13895" data-name="Action">
                <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[normal] min-w-px not-italic relative text-[14px] text-[color:var(--rm-text-on-destructive,white)] text-center" data-node-id="I41:13895;17:1585">
                  Edit house
                </Copy>
              </Region>
            </Region>
          </Region>
          <Region caption="Overview Payment history Meter-reading history Documents House notices" className="border-[var(--rm-border-default,#e4e7ec)] border-b border-solid content-stretch flex gap-[28px] items-start overflow-clip relative shrink-0 w-full" data-node-id="41:13897" data-name="House navigation">
            <Region caption="Overview" className="border-[var(--rm-brand-forest,#166534)] border-b-2 border-solid content-stretch flex h-[42px] items-center overflow-clip relative shrink-0" data-node-id="41:13898" data-name="Record tab">
              <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[13px] text-[color:var(--rm-brand-forest,#166534)] whitespace-nowrap" data-node-id="41:13899">
                Overview
              </Copy>
            </Region>
            <Region caption="Payment history" className="border-0 border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex h-[42px] items-center overflow-clip relative shrink-0" data-node-id="41:13900" data-name="Record tab">
              <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[13px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="41:13901">
                Payment history
              </Copy>
            </Region>
            <Region caption="Meter-reading history" className="border-0 border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex h-[42px] items-center overflow-clip relative shrink-0" data-node-id="41:13902" data-name="Record tab">
              <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[13px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="41:13903">
                Meter-reading history
              </Copy>
            </Region>
            <Region caption="Documents" className="border-0 border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex h-[42px] items-center overflow-clip relative shrink-0" data-node-id="41:13904" data-name="Record tab">
              <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[13px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="41:13905">
                Documents
              </Copy>
            </Region>
            <Region caption="House notices" className="border-0 border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex h-[42px] items-center overflow-clip relative shrink-0" data-node-id="41:13906" data-name="Record tab">
              <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[13px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="41:13907">
                House notices
              </Copy>
            </Region>
          </Region>
          <Region className="content-stretch flex gap-[24px] items-start overflow-clip relative shrink-0 w-full" data-node-id="41:13908" data-name="House record overview">
            <Region className="content-stretch flex flex-[1_0_0] flex-col gap-[20px] items-start min-w-px overflow-clip relative" data-node-id="41:13909" data-name="Financial record">
              <Region caption="October 2026 · Rent RECEIVED ₹8,500 RENT OUTSTANDING ₹0 Approved 03 Oct 2026 · Arun Kumar · UPI" className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex flex-col gap-[10px] items-start overflow-clip p-[18px] relative rounded-[12px] shrink-0 w-full" data-node-id="41:13910" data-name="October 2026 · Rent">
                <Region caption="October 2026 · Rent" className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="41:13911" data-name="Section heading">
                  <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[1.45] min-w-px not-italic relative text-[16px] text-[color:var(--rm-text-primary,#17211b)]" data-node-id="41:13912">
                    October 2026 · Rent
                  </Copy>
                </Region>
                <Region caption="RECEIVED ₹8,500 RENT OUTSTANDING ₹0" className="content-stretch flex gap-[32px] items-center overflow-clip relative shrink-0 w-full" data-node-id="41:13913" data-name="Rent position">
                  <Region caption="RECEIVED ₹8,500" className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[1.45] min-w-px not-italic overflow-clip relative" data-node-id="41:13914" data-name="Received rent">
                    <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="41:13915">
                      RECEIVED
                    </Copy>
                    <Copy className="font-sans font-semibold relative shrink-0 text-[30px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="41:13916">
                      ₹8,500
                    </Copy>
                  </Region>
                  <Region caption="RENT OUTSTANDING ₹0" className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[1.45] min-w-px not-italic overflow-clip relative" data-node-id="41:13917" data-name="Outstanding">
                    <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="41:13918">
                      RENT OUTSTANDING
                    </Copy>
                    <Copy className="font-sans font-semibold relative shrink-0 text-[30px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="41:13919">
                      ₹0
                    </Copy>
                  </Region>
                  <PaymentStatus className="bg-[var(--rm-surface-success,#eef7f0)] content-stretch flex items-start overflow-clip px-[8px] py-[4px] relative rounded-[6px] shrink-0" />
                </Region>
                <Copy className="[word-break:break-word] font-sans font-normal leading-[1.45] not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="41:13922">
                  Approved 03 Oct 2026 · Arun Kumar · UPI
                </Copy>
              </Region>
              <Region className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex flex-col gap-[10px] items-start overflow-clip p-[18px] relative rounded-[12px] shrink-0 w-full" data-node-id="41:13923" data-name="Utilities">
                <Region caption="Utilities" className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="41:13924" data-name="Section heading">
                  <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[1.45] min-w-px not-italic relative text-[16px] text-[color:var(--rm-text-primary,#17211b)]" data-node-id="41:13925">
                    Utilities
                  </Copy>
                </Region>
                <Region caption="Water · October 2026 Due 25 Oct 2026 · F1 allocation Unpaid ₹450" className="border-[var(--rm-border-default,#e4e7ec)] border-b border-solid content-stretch flex gap-[12px] h-[84px] items-center overflow-clip py-[12px] relative shrink-0 w-full" data-node-id="41:13926" data-name="Water bill">
                  <Region caption="Water · October 2026 Due 25 Oct 2026 · F1 allocation Unpaid" className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip relative" data-node-id="I41:13926;17:1692" data-name="Record information">
                    <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] min-w-full not-italic relative shrink-0 text-[14px] text-[color:var(--rm-text-primary,#17211b)] w-[min-content]" data-node-id="I41:13926;17:1693">
                      Water · October 2026
                    </Copy>
                    <Copy className="[word-break:break-word] font-sans font-normal leading-[1.45] min-w-full not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-[min-content]" data-node-id="I41:13926;17:1694">
                      Due 25 Oct 2026 · F1 allocation
                    </Copy>
                    <Region caption="Unpaid" className="bg-[var(--rm-surface-error,#fef3f2)] content-stretch flex items-start overflow-clip px-[8px] py-[4px] relative rounded-[6px] shrink-0" data-node-id="I41:13926;17:1695" data-name="Status">
                      <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[11px] text-[color:var(--rm-status-error,#dc2626)] whitespace-nowrap" data-node-id="I41:13926;17:1696">
                        Unpaid
                      </Copy>
                    </Region>
                  </Region>
                  <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[15px] text-[color:var(--rm-text-primary,#17211b)] text-right whitespace-nowrap" data-node-id="I41:13926;17:1697">
                    ₹450
                  </Copy>
                </Region>
                <Region className="bg-[var(--rm-border-default,#e4e7ec)] h-px relative shrink-0 w-full" data-node-id="41:13933" data-name="Divider" />
                <Region caption="Electricity / EB · ₹1,240 Paid directly to provider · informational, not owed to owner Paid ₹1,240" className="border-[var(--rm-border-default,#e4e7ec)] border-b border-solid content-stretch flex gap-[12px] h-[84px] items-center overflow-clip py-[12px] relative shrink-0 w-full" data-node-id="41:13934" data-name="EB bill">
                  <Region caption="Electricity / EB · ₹1,240 Paid directly to provider · informational, not owed to owner Paid" className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip relative" data-node-id="I41:13934;17:1700" data-name="Record information">
                    <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] min-w-full not-italic relative shrink-0 text-[14px] text-[color:var(--rm-text-primary,#17211b)] w-[min-content]" data-node-id="I41:13934;17:1701">
                      Electricity / EB · ₹1,240
                    </Copy>
                    <Copy className="[word-break:break-word] font-sans font-normal leading-[1.45] min-w-full not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-[min-content]" data-node-id="I41:13934;17:1702">
                      Paid directly to provider · informational, not owed to owner
                    </Copy>
                    <Region caption="Paid" className="bg-[var(--rm-surface-success,#eef7f0)] content-stretch flex items-start overflow-clip px-[8px] py-[4px] relative rounded-[6px] shrink-0" data-node-id="I41:13934;17:1703" data-name="Status">
                      <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[11px] text-[color:var(--rm-brand-forest,#166534)] whitespace-nowrap" data-node-id="I41:13934;17:1704">
                        Paid
                      </Copy>
                    </Region>
                  </Region>
                  <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[15px] text-[color:var(--rm-text-primary,#17211b)] text-right whitespace-nowrap" data-node-id="I41:13934;17:1705">
                    ₹1,240
                  </Copy>
                </Region>
              </Region>
              <Region caption="House layout 2 Bedrooms 2 Bathrooms 1 Hall 1 Kitchen 1 Dressing room" className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex flex-col gap-[10px] items-start overflow-clip p-[18px] relative rounded-[12px] shrink-0 w-full" data-node-id="41:13941" data-name="House layout">
                <Region caption="House layout" className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="41:13942" data-name="Section heading">
                  <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[1.45] min-w-px not-italic relative text-[16px] text-[color:var(--rm-text-primary,#17211b)]" data-node-id="41:13943">
                    House layout
                  </Copy>
                </Region>
                <Region caption="2 Bedrooms 2 Bathrooms 1 Hall 1 Kitchen 1 Dressing room" className="[word-break:break-word] content-stretch flex gap-[16px] items-start leading-[1.45] not-italic overflow-clip relative shrink-0 w-full" data-node-id="41:13944" data-name="Room composition">
                  <Region caption="2 Bedrooms" className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip relative" data-node-id="41:13945" data-name="Room count">
                    <Copy className="font-sans font-semibold relative shrink-0 text-[16px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="41:13946">
                      2
                    </Copy>
                    <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="41:13947">
                      Bedrooms
                    </Copy>
                  </Region>
                  <Region caption="2 Bathrooms" className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip relative" data-node-id="41:13948" data-name="Room count">
                    <Copy className="font-sans font-semibold relative shrink-0 text-[16px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="41:13949">
                      2
                    </Copy>
                    <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="41:13950">
                      Bathrooms
                    </Copy>
                  </Region>
                  <Region caption="1 Hall" className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip relative" data-node-id="41:13951" data-name="Room count">
                    <Copy className="font-sans font-semibold relative shrink-0 text-[16px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="41:13952">
                      1
                    </Copy>
                    <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="41:13953">
                      Hall
                    </Copy>
                  </Region>
                  <Region caption="1 Kitchen" className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip relative" data-node-id="41:13954" data-name="Room count">
                    <Copy className="font-sans font-semibold relative shrink-0 text-[16px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="41:13955">
                      1
                    </Copy>
                    <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="41:13956">
                      Kitchen
                    </Copy>
                  </Region>
                  <Region caption="1 Dressing room" className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip relative" data-node-id="41:13957" data-name="Room count">
                    <Copy className="font-sans font-semibold relative shrink-0 text-[16px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="41:13958">
                      1
                    </Copy>
                    <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="41:13959">
                      Dressing room
                    </Copy>
                  </Region>
                </Region>
              </Region>
            </Region>
            <Region className="content-stretch flex flex-col gap-[20px] items-start overflow-clip relative shrink-0 w-[360px]" data-node-id="41:13960" data-name="Tenant and linked records">
              <Region caption="Current tenant Arun Kumar F1 · Occupied Active tenant Assign / change tenant" className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex flex-col gap-[10px] items-start overflow-clip p-[18px] relative rounded-[12px] shrink-0 w-full" data-node-id="41:13961" data-name="Current tenant">
                <Region caption="Current tenant" className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="41:13962" data-name="Section heading">
                  <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[1.45] min-w-px not-italic relative text-[16px] text-[color:var(--rm-text-primary,#17211b)]" data-node-id="41:13963">
                    Current tenant
                  </Copy>
                </Region>
                <Region caption="Arun Kumar F1 · Occupied Active tenant" className="border-[var(--rm-border-default,#e4e7ec)] border-b border-solid content-stretch flex h-[76px] items-center overflow-clip py-[12px] relative shrink-0 w-full" data-node-id="41:13964" data-name="Tenant identity">
                  <Region caption="Arun Kumar F1 · Occupied Active tenant" className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip relative" data-node-id="I41:13964;17:1685" data-name="Record information">
                    <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] min-w-full not-italic relative shrink-0 text-[14px] text-[color:var(--rm-text-primary,#17211b)] w-[min-content]" data-node-id="I41:13964;17:1686">
                      Arun Kumar
                    </Copy>
                    <Copy className="[word-break:break-word] font-sans font-normal leading-[1.45] min-w-full not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-[min-content]" data-node-id="I41:13964;17:1687">
                      F1 · Occupied
                    </Copy>
                    <Region caption="Active tenant" className="bg-[var(--rm-surface-success,#eef7f0)] content-stretch flex items-start overflow-clip px-[8px] py-[4px] relative rounded-[6px] shrink-0" data-node-id="I41:13964;17:1688" data-name="Status">
                      <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[11px] text-[color:var(--rm-brand-forest,#166534)] whitespace-nowrap" data-node-id="I41:13964;17:1689">
                        Active tenant
                      </Copy>
                    </Region>
                  </Region>
                </Region>
                <Region caption="Assign / change tenant" className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-strong,#cbd5e1)] border-solid content-stretch flex h-[48px] items-center justify-center min-h-[48px] overflow-clip px-[16px] py-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="41:13970" data-name="Action">
                  <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[normal] min-w-px not-italic relative text-[14px] text-[color:var(--rm-brand-forest,#166534)] text-center" data-node-id="I41:13970;17:1588">
                    Assign / change tenant
                  </Copy>
                </Region>
              </Region>
              <Region caption="Documents View all → Rental agreement Shared with tenant · PDF ↗ Meter photo ↗ Tenant KYC Owner record ↗" className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex flex-col gap-[10px] items-start overflow-clip p-[18px] relative rounded-[12px] shrink-0 w-full" data-node-id="41:13973" data-name="Documents">
                <Region caption="Documents View all →" className="[word-break:break-word] content-stretch flex font-sans font-semibold items-center justify-between leading-[1.45] not-italic overflow-clip relative shrink-0 w-full" data-node-id="41:13974" data-name="Section heading">
                  <Copy className="flex-[1_0_0] min-w-px relative text-[16px] text-[color:var(--rm-text-primary,#17211b)]" data-node-id="41:13975">
                    Documents
                  </Copy>
                  <Copy className="relative shrink-0 text-[13px] text-[color:var(--rm-brand-forest,#166534)] whitespace-nowrap" data-node-id="41:13976">
                    View all →
                  </Copy>
                </Region>
                <Region caption="Rental agreement Shared with tenant · PDF ↗" className="content-stretch flex gap-[12px] items-center overflow-clip py-[4px] relative shrink-0 w-full" data-node-id="41:13977" data-name="Record">
                  <Region className="relative shrink-0 size-[20px]" data-node-id="41:14517" data-name="file-text">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFileText} />
                  </Region>
                  <Region caption="Rental agreement Shared with tenant · PDF" className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[3px] items-start leading-[1.45] min-w-px not-italic overflow-clip relative" data-node-id="41:13979" data-name="Record information">
                    <Copy className="font-sans font-semibold relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="41:13980">
                      Rental agreement
                    </Copy>
                    <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="41:13981">
                      Shared with tenant · PDF
                    </Copy>
                  </Region>
                  <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[14px] text-[color:var(--rm-text-primary,#17211b)] whitespace-nowrap" data-node-id="41:13982">
                    ↗
                  </Copy>
                </Region>
                <Region caption="Meter photo ↗" className="content-stretch flex gap-[12px] items-center overflow-clip py-[4px] relative shrink-0 w-full" data-node-id="41:13983" data-name="Record">
                  <Region className="relative shrink-0 size-[20px]" data-node-id="41:14520" data-name="image">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgImage} />
                  </Region>
                  <Region caption="Meter photo" className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip relative" data-node-id="41:13985" data-name="Record information">
                    <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="41:13986">
                      Meter photo
                    </Copy>
                  </Region>
                  <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[14px] text-[color:var(--rm-text-primary,#17211b)] whitespace-nowrap" data-node-id="41:13987">
                    ↗
                  </Copy>
                </Region>
                <Region caption="Tenant KYC Owner record ↗" className="content-stretch flex gap-[12px] items-center overflow-clip py-[4px] relative shrink-0 w-full" data-node-id="41:13988" data-name="Record">
                  <Region className="relative shrink-0 size-[20px]" data-node-id="41:14523" data-name="contact-round">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgContactRound} />
                  </Region>
                  <Region caption="Tenant KYC Owner record" className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[3px] items-start leading-[1.45] min-w-px not-italic overflow-clip relative" data-node-id="41:13990" data-name="Record information">
                    <Copy className="font-sans font-semibold relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="41:13991">
                      Tenant KYC
                    </Copy>
                    <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="41:13992">
                      Owner record
                    </Copy>
                  </Region>
                  <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[14px] text-[color:var(--rm-text-primary,#17211b)] whitespace-nowrap" data-node-id="41:13993">
                    ↗
                  </Copy>
                </Region>
              </Region>
              <Region caption="Linked house notices Water supply interruption 21 Oct 2026 · 10 AM–12 PM View house notices →" className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex flex-col gap-[10px] items-start overflow-clip p-[18px] relative rounded-[12px] shrink-0 w-full" data-node-id="41:13994" data-name="Linked house notices">
                <Region caption="Linked house notices" className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="41:13995" data-name="Section heading">
                  <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[1.45] min-w-px not-italic relative text-[16px] text-[color:var(--rm-text-primary,#17211b)]" data-node-id="41:13996">
                    Linked house notices
                  </Copy>
                </Region>
                <Region caption="Water supply interruption 21 Oct 2026 · 10 AM–12 PM" className="content-stretch flex gap-[12px] items-center overflow-clip py-[4px] relative shrink-0 w-full" data-node-id="41:13997" data-name="Record">
                  <Region className="relative shrink-0 size-[20px]" data-node-id="41:14526" data-name="megaphone">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMegaphone1} />
                  </Region>
                  <Region caption="Water supply interruption 21 Oct 2026 · 10 AM–12 PM" className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[3px] items-start leading-[1.45] min-w-px not-italic overflow-clip relative" data-node-id="41:13999" data-name="Record information">
                    <Copy className="font-sans font-semibold relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="41:14000">
                      Water supply interruption
                    </Copy>
                    <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="41:14001">
                      21 Oct 2026 · 10 AM–12 PM
                    </Copy>
                  </Region>
                </Region>
                <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[13px] text-[color:var(--rm-brand-forest,#166534)] whitespace-nowrap" data-node-id="41:14002">
                  View house notices →
                </Copy>
              </Region>
            </Region>
          </Region>
        </Region>
      </Region>
    </Region>
  );
}
