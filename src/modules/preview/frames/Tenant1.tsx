import { Region, Copy } from '../ScreenControls'
const imgIosSignal = "/frame-icons/41_14529.svg";
const imgIosWifiSignal = "/frame-icons/41_14532.svg";
const imgIosBatteryFull = "/frame-icons/41_14535.svg";
const imgBuilding2 = "/frame-icons/41_14538.svg";
const imgBell = "/frame-icons/41_14541.svg";
const imgMegaphone = "/frame-icons/41_14544.svg";
const imgChevronRight = "/frame-icons/41_14559.svg";
const imgWrench = "/frame-icons/41_14550.svg";
const imgFileText = "/frame-icons/41_14556.svg";
const imgHouse = "/frame-icons/41_14562.svg";
const imgWallet = "/frame-icons/41_14565.svg";
const imgReceipt = "/frame-icons/41_14568.svg";
const imgMegaphone1 = "/frame-icons/41_14571.svg";
const imgMenu = "/frame-icons/41_14574.svg";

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

export default function V2MobileTenantHomeLight() {
  return (
    <Region className="bg-[var(--rm-surface-background,#f7f8fa)] content-stretch flex flex-col items-start relative size-full" data-node-id="41:14004" data-name="V2 / Mobile — Tenant home / Light">
      <Region caption="9:41" className="content-stretch flex h-[44px] items-center justify-between overflow-clip px-[24px] relative shrink-0 w-full" data-node-id="41:14005" data-name="System status">
        <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] whitespace-nowrap" data-node-id="41:14006">
          9:41
        </Copy>
        <Region className="content-stretch flex gap-[5px] items-start overflow-clip relative shrink-0" data-node-id="41:14007" data-name="Device status">
          <Region className="relative shrink-0 size-[18px]" data-node-id="41:14529" data-name="ios-signal">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosSignal} />
          </Region>
          <Region className="relative shrink-0 size-[18px]" data-node-id="41:14532" data-name="ios-wifi-signal">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosWifiSignal} />
          </Region>
          <Region className="h-[18px] relative shrink-0 w-[25px]" data-node-id="41:14535" data-name="ios-battery-full">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosBatteryFull} />
          </Region>
        </Region>
      </Region>
      <Region caption="Ananya Residences F1 · Tenant workspace" className="content-stretch flex gap-[10px] h-[56px] items-center overflow-clip px-[20px] relative shrink-0 w-full" data-node-id="41:14011" data-name="Property toolbar">
        <Region className="relative shrink-0 size-[20px]" data-node-id="41:14538" data-name="building-2">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBuilding2} />
        </Region>
        <Region caption="Ananya Residences F1 · Tenant workspace" className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-px items-start leading-[1.45] min-w-px not-italic overflow-clip relative" data-node-id="41:14013" data-name="Context">
          <Copy className="font-sans font-semibold relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="41:14014">
            Ananya Residences
          </Copy>
          <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="41:14015">
            F1 · Tenant workspace
          </Copy>
        </Region>
        <Region className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[44px]" data-node-id="41:14016" data-name="Notifications">
          <Region className="relative shrink-0 size-[20px]" data-node-id="41:14541" data-name="bell">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBell} />
          </Region>
        </Region>
      </Region>
      <Region className="content-stretch flex flex-col h-[658px] items-start overflow-clip pb-[10px] pt-[12px] px-[20px] relative shrink-0 w-full" data-node-id="41:14018" data-name="Viewport content">
        <Region className="content-stretch flex flex-col gap-[10px] items-start overflow-clip relative shrink-0 w-full" data-node-id="41:14019" data-name="Tenant home content">
          <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[24px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="41:14020">
            Welcome home, Arun
          </Copy>
          <Region caption="October 2026 rent ₹8,500 ₹0 outstanding Approved 03 Oct 2026 · UPI View rent history →" className="bg-[var(--rm-surface-success,#eef7f0)] content-stretch flex flex-col gap-[8px] items-start overflow-clip p-[16px] relative rounded-[12px] shrink-0 w-full" data-node-id="41:14021" data-name="October rent receipt">
            <Region caption="October 2026 rent" className="content-stretch flex items-start justify-between overflow-clip relative shrink-0 w-full" data-node-id="41:14022" data-name="Rent heading">
              <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[1.45] min-w-px not-italic relative text-[13px] text-[color:var(--rm-text-primary,#17211b)]" data-node-id="41:14023">
                October 2026 rent
              </Copy>
              <PaymentStatus className="bg-[var(--rm-surface-success,#eef7f0)] content-stretch flex items-start overflow-clip px-[8px] py-[4px] relative rounded-[6px] shrink-0" />
            </Region>
            <Region caption="₹8,500 ₹0 outstanding" className="[word-break:break-word] content-stretch flex font-sans font-semibold items-baseline justify-between not-italic overflow-clip relative shrink-0 w-full whitespace-nowrap" data-node-id="41:14026" data-name="Receipt amount">
              <Copy className="leading-[1.45] relative shrink-0 text-[26px] text-[color:var(--rm-text-primary,#17211b)]" data-node-id="41:14027">
                ₹8,500
              </Copy>
              <Copy className="leading-[normal] relative shrink-0 text-[12px] text-[color:var(--rm-brand-forest,#166534)]" data-node-id="41:14028">
                ₹0 outstanding
              </Copy>
            </Region>
            <Copy className="[word-break:break-word] font-sans font-normal leading-[1.45] min-w-full not-italic relative shrink-0 text-[12px] text-[color:var(--rm-brand-forest,#166534)] w-[min-content]" data-node-id="41:14029">
              Approved 03 Oct 2026 · UPI
            </Copy>
            <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[13px] text-[color:var(--rm-brand-forest,#166534)] whitespace-nowrap" data-node-id="41:14030">
              View rent history →
            </Copy>
          </Region>
          <Region caption="Your bills View all → Water · Unpaid Due 25 Oct 2026 · View bill → ₹450 EB · Paid directly to provider Informational · View bill → ₹1,240" className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic overflow-clip relative shrink-0 w-full" data-node-id="41:14031" data-name="Bills">
            <Region caption="Your bills View all →" className="content-stretch flex font-sans font-semibold items-start justify-between overflow-clip relative shrink-0 w-full" data-node-id="41:14032" data-name="Bills heading">
              <Copy className="flex-[1_0_0] leading-[1.45] min-w-px relative text-[16px] text-[color:var(--rm-text-primary,#17211b)]" data-node-id="41:14033">
                Your bills
              </Copy>
              <Copy className="leading-[normal] relative shrink-0 text-[12px] text-[color:var(--rm-brand-forest,#166534)] whitespace-nowrap" data-node-id="41:14034">
                View all →
              </Copy>
            </Region>
            <Region caption="Water · Unpaid Due 25 Oct 2026 · View bill → ₹450 EB · Paid directly to provider Informational · View bill → ₹1,240" className="bg-[var(--rm-surface-card,white)] content-stretch flex flex-col items-start overflow-clip px-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="41:14035" data-name="Bill records">
              <Region caption="Water · Unpaid Due 25 Oct 2026 · View bill → ₹450" className="border-[var(--rm-border-default,#e4e7ec)] border-b border-solid content-stretch flex gap-[12px] h-[64px] items-center overflow-clip py-[12px] relative shrink-0 w-full" data-node-id="41:14036" data-name="Unpaid water bill">
                <Region caption="Water · Unpaid Due 25 Oct 2026 · View bill →" className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[1.45] min-w-px overflow-clip relative" data-node-id="I41:14036;17:1692" data-name="Record information">
                  <Copy className="font-sans font-semibold min-w-full relative shrink-0 text-[14px] text-[color:var(--rm-text-primary,#17211b)] w-[min-content]" data-node-id="I41:14036;17:1693">
                    Water · Unpaid
                  </Copy>
                  <Copy className="font-sans font-normal min-w-full relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-[min-content]" data-node-id="I41:14036;17:1694">
                    Due 25 Oct 2026 · View bill →
                  </Copy>
                </Region>
                <Copy className="font-sans font-semibold leading-[normal] relative shrink-0 text-[15px] text-[color:var(--rm-text-primary,#17211b)] text-right whitespace-nowrap" data-node-id="I41:14036;17:1697">
                  ₹450
                </Copy>
              </Region>
              <Region caption="EB · Paid directly to provider Informational · View bill → ₹1,240" className="border-[var(--rm-border-default,#e4e7ec)] border-b border-solid content-stretch flex gap-[12px] h-[64px] items-center overflow-clip py-[12px] relative shrink-0 w-full" data-node-id="41:14043" data-name="Paid electricity bill">
                <Region caption="EB · Paid directly to provider Informational · View bill →" className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[1.45] min-w-px overflow-clip relative" data-node-id="I41:14043;17:1700" data-name="Record information">
                  <Copy className="font-sans font-semibold min-w-full relative shrink-0 text-[14px] text-[color:var(--rm-text-primary,#17211b)] w-[min-content]" data-node-id="I41:14043;17:1701">
                    EB · Paid directly to provider
                  </Copy>
                  <Copy className="font-sans font-normal min-w-full relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-[min-content]" data-node-id="I41:14043;17:1702">
                    Informational · View bill →
                  </Copy>
                </Region>
                <Copy className="font-sans font-semibold leading-[normal] relative shrink-0 text-[15px] text-[color:var(--rm-text-primary,#17211b)] text-right whitespace-nowrap" data-node-id="I41:14043;17:1705">
                  ₹1,240
                </Copy>
              </Region>
            </Region>
          </Region>
          <Region className="content-stretch flex flex-col gap-[9px] items-start overflow-clip relative shrink-0 w-full" data-node-id="41:14050" data-name="Around your home">
            <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[16px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="41:14051">
              Around your home
            </Copy>
            <Region caption="Water supply interruption 21 Oct · 10 AM–12 PM · Notice" className="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0 w-full" data-node-id="41:14052" data-name="Home update">
              <Region className="relative shrink-0 size-[18px]" data-node-id="41:14544" data-name="megaphone">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMegaphone} />
              </Region>
              <Region caption="Water supply interruption 21 Oct · 10 AM–12 PM · Notice" className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start leading-[1.45] min-w-px not-italic overflow-clip relative" data-node-id="41:14054" data-name="Update information">
                <Copy className="font-sans font-semibold relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="41:14055">
                  Water supply interruption
                </Copy>
                <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="41:14056">
                  21 Oct · 10 AM–12 PM · Notice
                </Copy>
              </Region>
              <Region className="relative shrink-0 size-[16px]" data-node-id="41:14547" data-name="chevron-right">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChevronRight} />
              </Region>
            </Region>
            <Region caption="Kitchen tap leak M-104 · In progress · Maintenance" className="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0 w-full" data-node-id="41:14058" data-name="Home update">
              <Region className="relative shrink-0 size-[18px]" data-node-id="41:14550" data-name="wrench">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgWrench} />
              </Region>
              <Region caption="Kitchen tap leak M-104 · In progress · Maintenance" className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start leading-[1.45] min-w-px not-italic overflow-clip relative" data-node-id="41:14060" data-name="Update information">
                <Copy className="font-sans font-semibold relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="41:14061">
                  Kitchen tap leak
                </Copy>
                <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="41:14062">
                  M-104 · In progress · Maintenance
                </Copy>
              </Region>
              <Region className="relative shrink-0 size-[16px]" data-node-id="41:14553" data-name="chevron-right">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChevronRight} />
              </Region>
            </Region>
            <Region caption="Rental agreement Shared with you · PDF" className="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0 w-full" data-node-id="41:14064" data-name="Home update">
              <Region className="relative shrink-0 size-[18px]" data-node-id="41:14556" data-name="file-text">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFileText} />
              </Region>
              <Region caption="Rental agreement Shared with you · PDF" className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start leading-[1.45] min-w-px not-italic overflow-clip relative" data-node-id="41:14066" data-name="Update information">
                <Copy className="font-sans font-semibold relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="41:14067">
                  Rental agreement
                </Copy>
                <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="41:14068">
                  Shared with you · PDF
                </Copy>
              </Region>
              <Region className="relative shrink-0 size-[16px]" data-node-id="41:14559" data-name="chevron-right">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChevronRight} />
              </Region>
            </Region>
          </Region>
          <Region caption="Submit a payment October rent is settled. UPI is not verification. Other payments need proof and stay Pending Approval until reviewed." className="content-stretch flex flex-col gap-[6px] items-start overflow-clip relative shrink-0 w-full" data-node-id="41:14070" data-name="Payment submission">
            <Region caption="Submit a payment" className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-strong,#cbd5e1)] border-solid content-stretch flex h-[48px] items-center justify-center min-h-[48px] overflow-clip px-[16px] py-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="41:14071" data-name="Action">
              <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[normal] min-w-px not-italic relative text-[14px] text-[color:var(--rm-brand-forest,#166534)] text-center" data-node-id="I41:14071;17:1588">
                Submit a payment
              </Copy>
            </Region>
            <Copy className="[word-break:break-word] font-sans font-normal leading-[1.45] not-italic relative shrink-0 text-[11px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="41:14074">
              October rent is settled. UPI is not verification. Other payments need proof and stay Pending Approval until reviewed.
            </Copy>
          </Region>
        </Region>
      </Region>
      <Region caption="Home Payments Bills Notices More" className="bg-[var(--rm-surface-card,white)] border-[var(--rm-border-default,#e4e7ec)] border-solid border-t content-stretch flex flex-col h-[86px] items-start overflow-clip pb-[8px] pt-[10px] px-[8px] relative shrink-0 w-full" data-node-id="41:14075" data-name="Tenant navigation">
        <Region caption="Home Payments Bills Notices More" className="content-stretch flex items-start overflow-clip relative shrink-0 w-full" data-node-id="41:14076" data-name="Destinations">
          <Region caption="Home" className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-center min-w-px overflow-clip relative" data-node-id="41:14077" data-name="Navigation item">
            <Region className="relative shrink-0 size-[20px]" data-node-id="41:14562" data-name="house">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHouse} />
            </Region>
            <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[11px] text-[color:var(--rm-brand-forest,#166534)] whitespace-nowrap" data-node-id="41:14079">
              Home
            </Copy>
          </Region>
          <Region caption="Payments" className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-center min-w-px overflow-clip relative" data-node-id="41:14080" data-name="Navigation item">
            <Region className="relative shrink-0 size-[20px]" data-node-id="41:14565" data-name="wallet">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgWallet} />
            </Region>
            <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[11px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="41:14082">
              Payments
            </Copy>
          </Region>
          <Region caption="Bills" className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-center min-w-px overflow-clip relative" data-node-id="41:14083" data-name="Navigation item">
            <Region className="relative shrink-0 size-[20px]" data-node-id="41:14568" data-name="receipt">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgReceipt} />
            </Region>
            <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[11px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="41:14085">
              Bills
            </Copy>
          </Region>
          <Region caption="Notices" className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-center min-w-px overflow-clip relative" data-node-id="41:14086" data-name="Navigation item">
            <Region className="relative shrink-0 size-[20px]" data-node-id="41:14571" data-name="megaphone">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMegaphone1} />
            </Region>
            <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[11px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="41:14088">
              Notices
            </Copy>
          </Region>
          <Region caption="More" className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-center min-w-px overflow-clip relative" data-node-id="41:14089" data-name="Navigation item">
            <Region className="relative shrink-0 size-[20px]" data-node-id="41:14574" data-name="menu">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMenu} />
            </Region>
            <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[11px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="41:14091">
              More
            </Copy>
          </Region>
        </Region>
      </Region>
      <Region className="absolute bg-[var(--rm-text-primary,#17211b)] bottom-[8px] h-[4px] left-[135px] rounded-[4px] w-[120px]" data-node-id="41:14092" data-name="Home indicator" />
    </Region>
  );
}
