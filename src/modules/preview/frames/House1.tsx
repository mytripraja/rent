import { Region, Copy } from '../ScreenControls'
const imgIosSignal = "/frame-icons/41_14436.svg";
const imgIosWifiSignal = "/frame-icons/41_14439.svg";
const imgIosBatteryFull = "/frame-icons/41_14442.svg";
const imgBuilding2 = "/frame-icons/41_14445.svg";
const imgBell = "/frame-icons/41_14448.svg";
const imgArrowLeft = "/frame-icons/41_14451.svg";
const imgFileText = "/frame-icons/41_14454.svg";
const imgImage = "/frame-icons/41_14457.svg";
const imgContactRound = "/frame-icons/41_14460.svg";
const imgMegaphone = "/frame-icons/41_14463.svg";
const imgLayoutDashboard = "/frame-icons/I41_13788_17_1779.svg";
const imgHouse = "/frame-icons/I41_13788_17_1783.svg";
const imgBadgeCheck = "/frame-icons/I41_13788_17_1787.svg";
const imgMenu = "/frame-icons/I41_13788_17_1791.svg";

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

export default function V2MobileF1HouseDetailsLight() {
  return (
    <Region className="bg-[var(--rm-surface-background,#f7f8fa)] content-stretch flex flex-col items-start relative size-full" data-node-id="41:13709" data-name="V2 / Mobile — F1 House details / Light">
      <Region caption="9:41" className="content-stretch flex h-[44px] items-center justify-between overflow-clip px-[24px] relative shrink-0 w-full" data-node-id="41:13710" data-name="System status">
        <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] whitespace-nowrap" data-node-id="41:13711">
          9:41
        </Copy>
        <Region className="content-stretch flex gap-[5px] items-start overflow-clip relative shrink-0" data-node-id="41:13712" data-name="Device status">
          <Region className="relative shrink-0 size-[18px]" data-node-id="41:14436" data-name="ios-signal">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosSignal} />
          </Region>
          <Region className="relative shrink-0 size-[18px]" data-node-id="41:14439" data-name="ios-wifi-signal">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosWifiSignal} />
          </Region>
          <Region className="h-[18px] relative shrink-0 w-[25px]" data-node-id="41:14442" data-name="ios-battery-full">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosBatteryFull} />
          </Region>
        </Region>
      </Region>
      <Region caption="Ananya Residences Meera Shah · Owner workspace" className="content-stretch flex gap-[10px] h-[56px] items-center overflow-clip px-[20px] relative shrink-0 w-full" data-node-id="41:13716" data-name="Property toolbar">
        <Region className="relative shrink-0 size-[20px]" data-node-id="41:14445" data-name="building-2">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBuilding2} />
        </Region>
        <Region caption="Ananya Residences Meera Shah · Owner workspace" className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-px items-start leading-[1.45] min-w-px not-italic overflow-clip relative" data-node-id="41:13718" data-name="Context">
          <Copy className="font-sans font-semibold relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="41:13719">
            Ananya Residences
          </Copy>
          <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="41:13720">
            Meera Shah · Owner workspace
          </Copy>
        </Region>
        <Region className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[44px]" data-node-id="41:13721" data-name="Notifications">
          <Region className="relative shrink-0 size-[20px]" data-node-id="41:14448" data-name="bell">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBell} />
          </Region>
        </Region>
      </Region>
      <Region className="content-stretch flex flex-col h-[658px] items-start overflow-clip pb-[10px] pt-[12px] px-[20px] relative shrink-0 w-full" data-node-id="41:13723" data-name="Viewport content">
        <Region className="content-stretch flex flex-col gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="41:13724" data-name="F1 house record">
          <Region caption="House F1 Edit house" className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0 w-full" data-node-id="41:13725" data-name="Record header">
            <Region className="relative shrink-0 size-[20px]" data-node-id="41:14451" data-name="arrow-left">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgArrowLeft} />
            </Region>
            <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[1.45] min-w-px not-italic relative text-[24px] text-[color:var(--rm-text-primary,#17211b)]" data-node-id="41:13727">
              House F1
            </Copy>
            <Region caption="Edit house" className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-strong,#cbd5e1)] border-solid content-stretch flex h-[48px] items-center justify-center min-h-[48px] overflow-clip px-[16px] py-[12px] relative rounded-[8px] shrink-0 w-[104px]" data-node-id="41:13728" data-name="Action">
              <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[normal] min-w-px not-italic relative text-[14px] text-[color:var(--rm-brand-forest,#166534)] text-center" data-node-id="I41:13728;17:1588">
                Edit house
              </Copy>
            </Region>
          </Region>
          <Region caption="Arun Kumar Occupied · ₹8,500 / month" className="border-[var(--rm-border-default,#e4e7ec)] border-b border-solid content-stretch flex h-[64px] items-center overflow-clip py-[12px] relative shrink-0 w-full" data-node-id="41:13731" data-name="Current tenant">
            <Region caption="Arun Kumar Occupied · ₹8,500 / month" className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[1.45] min-w-px not-italic overflow-clip relative" data-node-id="I41:13731;17:1685" data-name="Record information">
              <Copy className="font-sans font-semibold min-w-full relative shrink-0 text-[14px] text-[color:var(--rm-text-primary,#17211b)] w-[min-content]" data-node-id="I41:13731;17:1686">
                Arun Kumar
              </Copy>
              <Copy className="font-sans font-normal min-w-full relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-[min-content]" data-node-id="I41:13731;17:1687">
                Occupied · ₹8,500 / month
              </Copy>
            </Region>
          </Region>
          <Region caption="October received · ₹8,500 Rent outstanding ₹0 · Approved 03 Oct 2026" className="bg-[var(--rm-surface-success,#eef7f0)] content-stretch flex flex-col gap-[6px] items-start overflow-clip p-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="41:13737" data-name="October rent summary">
            <Region caption="October received · ₹8,500" className="content-stretch flex items-start justify-between overflow-clip relative shrink-0 w-full" data-node-id="41:13738" data-name="Rent status">
              <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[14px] text-[color:var(--rm-text-primary,#17211b)] whitespace-nowrap" data-node-id="41:13739">
                October received · ₹8,500
              </Copy>
              <PaymentStatus className="bg-[var(--rm-surface-success,#eef7f0)] content-stretch flex items-start overflow-clip px-[8px] py-[4px] relative rounded-[6px] shrink-0" />
            </Region>
            <Copy className="[word-break:break-word] font-sans font-normal leading-[1.45] not-italic relative shrink-0 text-[12px] text-[color:var(--rm-brand-forest,#166534)] w-full" data-node-id="41:13742">
              Rent outstanding ₹0 · Approved 03 Oct 2026
            </Copy>
          </Region>
          <Region caption="Water · Unpaid Due 25 Oct 2026 ₹450 EB · Paid directly to provider Informational · not owed to owner ₹1,240" className="[word-break:break-word] bg-[var(--rm-surface-card,white)] content-stretch flex flex-col items-start not-italic overflow-clip px-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="41:13743" data-name="Utility ledger">
            <Region caption="Water · Unpaid Due 25 Oct 2026 ₹450" className="border-[var(--rm-border-default,#e4e7ec)] border-b border-solid content-stretch flex gap-[12px] h-[64px] items-center overflow-clip py-[12px] relative shrink-0 w-full" data-node-id="41:13744" data-name="Water allocation">
              <Region caption="Water · Unpaid Due 25 Oct 2026" className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[1.45] min-w-px overflow-clip relative" data-node-id="I41:13744;17:1692" data-name="Record information">
                <Copy className="font-sans font-semibold min-w-full relative shrink-0 text-[14px] text-[color:var(--rm-text-primary,#17211b)] w-[min-content]" data-node-id="I41:13744;17:1693">
                  Water · Unpaid
                </Copy>
                <Copy className="font-sans font-normal min-w-full relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-[min-content]" data-node-id="I41:13744;17:1694">
                  Due 25 Oct 2026
                </Copy>
              </Region>
              <Copy className="font-sans font-semibold leading-[normal] relative shrink-0 text-[15px] text-[color:var(--rm-text-primary,#17211b)] text-right whitespace-nowrap" data-node-id="I41:13744;17:1697">
                ₹450
              </Copy>
            </Region>
            <Region caption="EB · Paid directly to provider Informational · not owed to owner ₹1,240" className="border-[var(--rm-border-default,#e4e7ec)] border-b border-solid content-stretch flex gap-[12px] h-[64px] items-center overflow-clip py-[12px] relative shrink-0 w-full" data-node-id="41:13751" data-name="Provider direct electricity">
              <Region caption="EB · Paid directly to provider Informational · not owed to owner" className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[1.45] min-w-px overflow-clip relative" data-node-id="I41:13751;17:1700" data-name="Record information">
                <Copy className="font-sans font-semibold min-w-full relative shrink-0 text-[14px] text-[color:var(--rm-text-primary,#17211b)] w-[min-content]" data-node-id="I41:13751;17:1701">
                  EB · Paid directly to provider
                </Copy>
                <Copy className="font-sans font-normal min-w-full relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-[min-content]" data-node-id="I41:13751;17:1702">
                  Informational · not owed to owner
                </Copy>
              </Region>
              <Copy className="font-sans font-semibold leading-[normal] relative shrink-0 text-[15px] text-[color:var(--rm-text-primary,#17211b)] text-right whitespace-nowrap" data-node-id="I41:13751;17:1705">
                ₹1,240
              </Copy>
            </Region>
          </Region>
          <Region caption="House layout 2 bedrooms · 2 bathrooms · 1 hall · 1 kitchen 1 dressing room" className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic overflow-clip relative shrink-0 w-full" data-node-id="41:13758" data-name="Room composition">
            <Copy className="font-sans font-semibold leading-[1.45] relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="41:13759">
              House layout
            </Copy>
            <div className="font-sans font-normal leading-[0] relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="41:13760">
              <Copy className="leading-[1.45] mb-0">2 bedrooms · 2 bathrooms · 1 hall · 1 kitchen</Copy>
              <Copy className="leading-[1.45]">1 dressing room</Copy>
            </div>
          </Region>
          <Region caption="Documents Agreement Meter photo Tenant KYC" className="content-stretch flex flex-col gap-[6px] items-start overflow-clip relative shrink-0 w-full" data-node-id="41:13761" data-name="House documents">
            <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="41:13762">
              Documents
            </Copy>
            <Region caption="Agreement Meter photo Tenant KYC" className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="41:13763" data-name="Linked documents">
              <Region caption="Agreement" className="content-stretch flex flex-[1_0_0] gap-[5px] h-[36px] items-center min-w-px overflow-clip relative" data-node-id="41:13764" data-name="Document link">
                <Region className="relative shrink-0 size-[16px]" data-node-id="41:14454" data-name="file-text">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFileText} />
                </Region>
                <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--rm-brand-forest,#166534)] whitespace-nowrap" data-node-id="41:13766">
                  Agreement
                </Copy>
              </Region>
              <Region caption="Meter photo" className="content-stretch flex flex-[1_0_0] gap-[5px] h-[36px] items-center min-w-px overflow-clip relative" data-node-id="41:13767" data-name="Document link">
                <Region className="relative shrink-0 size-[16px]" data-node-id="41:14457" data-name="image">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgImage} />
                </Region>
                <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--rm-brand-forest,#166534)] whitespace-nowrap" data-node-id="41:13769">
                  Meter photo
                </Copy>
              </Region>
              <Region caption="Tenant KYC" className="content-stretch flex flex-[1_0_0] gap-[5px] h-[36px] items-center min-w-px overflow-clip relative" data-node-id="41:13770" data-name="Document link">
                <Region className="relative shrink-0 size-[16px]" data-node-id="41:14460" data-name="contact-round">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgContactRound} />
                </Region>
                <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--rm-brand-forest,#166534)] whitespace-nowrap" data-node-id="41:13772">
                  Tenant KYC
                </Copy>
              </Region>
            </Region>
          </Region>
          <Region caption="Payment history Meter history" className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="41:13773" data-name="Record histories">
            <Region caption="Payment history" className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-strong,#cbd5e1)] border-solid content-stretch flex flex-[1_0_0] h-[48px] items-center justify-center min-h-[48px] min-w-px overflow-clip px-[16px] py-[12px] relative rounded-[8px]" data-node-id="41:13774" data-name="Action">
              <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[normal] min-w-px not-italic relative text-[14px] text-[color:var(--rm-brand-forest,#166534)] text-center" data-node-id="I41:13774;17:1588">
                Payment history
              </Copy>
            </Region>
            <Region caption="Meter history" className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-strong,#cbd5e1)] border-solid content-stretch flex flex-[1_0_0] h-[48px] items-center justify-center min-h-[48px] min-w-px overflow-clip px-[16px] py-[12px] relative rounded-[8px]" data-node-id="41:13777" data-name="Action">
              <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[normal] min-w-px not-italic relative text-[14px] text-[color:var(--rm-brand-forest,#166534)] text-center" data-node-id="I41:13777;17:1588">
                Meter history
              </Copy>
            </Region>
          </Region>
          <Region caption="Water supply interruption → 21 Oct · 10 AM–12 PM · House notices" className="bg-[var(--rm-surface-inset,#f7f8fa)] content-stretch flex gap-[8px] items-center overflow-clip p-[10px] relative rounded-[8px] shrink-0 w-full" data-node-id="41:13780" data-name="Linked house notice">
            <Region className="relative shrink-0 size-[16px]" data-node-id="41:14463" data-name="megaphone">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMegaphone} />
            </Region>
            <Region caption="Water supply interruption → 21 Oct · 10 AM–12 PM · House notices" className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-sans font-normal gap-[2px] items-start leading-[1.45] min-w-px not-italic overflow-clip relative text-[12px]" data-node-id="41:13782" data-name="Notice information">
              <Copy className="relative shrink-0 text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="41:13783">
                Water supply interruption →
              </Copy>
              <Copy className="relative shrink-0 text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="41:13784">
                21 Oct · 10 AM–12 PM · House notices
              </Copy>
            </Region>
          </Region>
          <Region caption="Assign / change tenant" className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-strong,#cbd5e1)] border-solid content-stretch flex h-[48px] items-center justify-center min-h-[48px] overflow-clip px-[16px] py-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="41:13785" data-name="Action">
            <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[normal] min-w-px not-italic relative text-[14px] text-[color:var(--rm-brand-forest,#166534)] text-center" data-node-id="I41:13785;17:1588">
              Assign / change tenant
            </Copy>
          </Region>
        </Region>
      </Region>
      <Region caption="Dashboard Houses Approvals · 3 More" className="bg-[var(--rm-surface-card,white)] border-[var(--rm-border-default,#e4e7ec)] border-solid border-t content-stretch flex h-[86px] items-start overflow-clip pb-[24px] pt-[10px] px-[12px] relative shrink-0 w-full" data-node-id="41:13788" data-name="Owner navigation">
        <Region caption="Dashboard" className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-center min-w-px overflow-clip relative" data-node-id="I41:13788;17:1778" data-name="Navigation item">
          <Region className="relative shrink-0 size-[20px]" data-node-id="I41:13788;17:1779" data-name="layout-dashboard">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLayoutDashboard} />
          </Region>
          <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[11px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="I41:13788;17:1781">
            Dashboard
          </Copy>
        </Region>
        <Region caption="Houses" className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-center min-w-px overflow-clip relative" data-node-id="I41:13788;17:1782" data-name="Navigation item">
          <Region className="relative shrink-0 size-[20px]" data-node-id="I41:13788;17:1783" data-name="house">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHouse} />
          </Region>
          <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[11px] text-[color:var(--rm-brand-forest,#166534)] whitespace-nowrap" data-node-id="I41:13788;17:1785">
            Houses
          </Copy>
        </Region>
        <Region caption="Approvals · 3" className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-center min-w-px overflow-clip relative" data-node-id="I41:13788;17:1786" data-name="Navigation item">
          <Region className="relative shrink-0 size-[20px]" data-node-id="I41:13788;17:1787" data-name="badge-check">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBadgeCheck} />
          </Region>
          <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[11px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="I41:13788;17:1789">
            Approvals · 3
          </Copy>
        </Region>
        <Region caption="More" className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-center min-w-px overflow-clip relative" data-node-id="I41:13788;17:1790" data-name="Navigation item">
          <Region className="relative shrink-0 size-[20px]" data-node-id="I41:13788;17:1791" data-name="menu">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMenu} />
          </Region>
          <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[11px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="I41:13788;17:1793">
            More
          </Copy>
        </Region>
      </Region>
      <Region className="absolute bg-[var(--rm-text-primary,#17211b)] bottom-[8px] h-[4px] left-[135px] rounded-[4px] w-[120px]" data-node-id="41:13805" data-name="Home indicator" />
    </Region>
  );
}
