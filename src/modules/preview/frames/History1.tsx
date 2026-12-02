import { Region, Copy } from '../ScreenControls'
const imgIosSignal = "/frame-icons/16_3162.svg";
const imgIosWifiSignal = "/frame-icons/16_3165.svg";
const imgIosBatteryFull = "/frame-icons/16_3168.svg";
const imgBuilding2 = "/frame-icons/16_3171.svg";
const imgBell = "/frame-icons/16_3174.svg";
const imgSearch = "/frame-icons/16_3177.svg";
const imgChevronDown = "/frame-icons/16_3183.svg";
const imgCalendar = "/frame-icons/16_3180.svg";
const imgInfo = "/frame-icons/16_3198.svg";
const imgLayoutDashboard = "/frame-icons/16_3201.svg";
const imgHouse = "/frame-icons/16_3204.svg";
const imgBadgeCheck = "/frame-icons/16_3207.svg";
const imgMenu = "/frame-icons/16_3210.svg";

type ButtonProps = {
  className?: string;
  label?: string;
  state?: "Default";
  type?: "Secondary";
};

function Button({ className, label = "Action", state = "Default", type = "Secondary" }: ButtonProps) {
  return (
    <div className={className || "bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex items-center justify-center min-h-[48px] overflow-clip px-[16px] py-[12px] relative rounded-[8px] w-[392px]"} data-node-id="17:1589">
      <p className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[normal] min-w-px not-italic relative text-[14px] text-[color:var(--rm-brand-forest,black)] text-center" data-node-id="17:1588">
        {label}
      </p>
    </div>
  );
}

export default function Component11MobilePaymentHistory() {
  return (
    <Region className="bg-[var(--rm-surface-background,#f7f8fa)] content-stretch flex items-start relative size-full" data-node-id="16:1848" data-name="11 / Mobile — Payment history">
      <Region className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-[844px] min-w-px relative" data-node-id="16:1849" data-name="Workspace">
        <Region caption="9:41" className="content-stretch flex h-[44px] items-center justify-between overflow-clip px-[24px] relative shrink-0 w-full" data-node-id="16:1850" data-name="System status">
          <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] whitespace-nowrap" data-node-id="16:1851">
            9:41
          </Copy>
          <Region className="content-stretch flex gap-[5px] items-start overflow-clip relative shrink-0" data-node-id="16:1852" data-name="Device status">
            <Region className="relative shrink-0 size-[18px]" data-node-id="16:3162" data-name="ios-signal">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosSignal} />
            </Region>
            <Region className="relative shrink-0 size-[18px]" data-node-id="16:3165" data-name="ios-wifi-signal">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosWifiSignal} />
            </Region>
            <Region className="h-[18px] relative shrink-0 w-[25px]" data-node-id="16:3168" data-name="ios-battery-full">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosBatteryFull} />
            </Region>
          </Region>
        </Region>
        <Region caption="Ananya Residences MS" className="bg-[var(--rm-surface-card,white)] border-[var(--rm-border-default,#e4e7ec)] border-b border-solid content-stretch flex h-[56px] items-center justify-between overflow-clip px-[20px] relative shrink-0 w-full" data-node-id="16:1856" data-name="App bar">
          <Region caption="Ananya Residences" className="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0" data-node-id="16:1857" data-name="Property identity">
            <Region className="relative shrink-0 size-[20px]" data-node-id="16:3171" data-name="building-2">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBuilding2} />
            </Region>
            <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] whitespace-nowrap" data-node-id="16:1859">
              Ananya Residences
            </Copy>
          </Region>
          <Region caption="MS" className="content-stretch flex gap-[16px] items-center overflow-clip relative shrink-0" data-node-id="16:1860" data-name="Utilities">
            <Region className="relative shrink-0 size-[20px]" data-node-id="16:3174" data-name="bell">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBell} />
            </Region>
            <Region caption="MS" className="bg-[var(--rm-surface-success,#eef7f0)] content-stretch flex items-center justify-center overflow-clip relative rounded-[100px] shrink-0 size-[32px]" data-node-id="16:1862" data-name="Profile">
              <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[11px] text-[color:var(--rm-brand-forest,#166534)] whitespace-nowrap" data-node-id="16:1863">
                MS
              </Copy>
            </Region>
          </Region>
        </Region>
        <Region className="content-stretch flex flex-col gap-[24px] items-start min-h-[658px] p-[20px] relative shrink-0 w-full" data-node-id="16:1864" data-name="Page content">
          <Region caption="PROPERTY WORKSPACE Payment history Recorded and submitted payments, clearly separated" className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-node-id="16:1865" data-name="Page heading">
            <Region caption="PROPERTY WORKSPACE Payment history Recorded and submitted payments, clearly separated" className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-start leading-[1.45] min-w-px not-italic overflow-clip relative" data-node-id="16:1866" data-name="Heading copy">
              <Copy className="font-sans font-semibold relative shrink-0 text-[11px] text-[color:var(--rm-brand-forest,#166534)] w-full" data-node-id="16:1867">
                PROPERTY WORKSPACE
              </Copy>
              <Copy className="font-sans font-semibold relative shrink-0 text-[24px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="16:1868">
                Payment history
              </Copy>
              <Copy className="font-sans font-normal relative shrink-0 text-[13px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="16:1869">
                Recorded and submitted payments, clearly separated
              </Copy>
            </Region>
          </Region>
          <Region className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full" data-node-id="16:1870" data-name="Content regions">
            <Region caption="Reference search Search transaction, unit or tenant" className="content-stretch flex flex-col gap-[7px] items-start overflow-clip relative shrink-0 w-full" data-node-id="16:1871" data-name="Field">
              <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="16:1872">
                Reference search
              </Copy>
              <Region field="Field" caption="Search transaction, unit or tenant" className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex gap-[8px] items-center min-h-[48px] overflow-clip p-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="16:1873" data-name="Input">
                <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-normal leading-[1.45] min-w-px not-italic relative text-[14px] text-[color:var(--rm-text-secondary,#667085)]" data-node-id="16:1874">
                  Search transaction, unit or tenant
                </Copy>
                <Region className="relative shrink-0 size-[18px]" data-node-id="16:3177" data-name="search">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSearch} />
                </Region>
              </Region>
            </Region>
            <Region caption="All Rent Water EB" className="content-start flex flex-wrap gap-[6px] items-start overflow-clip relative shrink-0 w-full" data-node-id="16:1876" data-name="Filters">
              <Region caption="All" className="bg-[var(--rm-surface-success,#eef7f0)] border border-[var(--rm-brand-forest,#166534)] border-solid content-stretch flex items-start min-h-[40px] overflow-clip px-[12px] py-[10px] relative rounded-[8px] shrink-0" data-node-id="16:1877" data-name="Filter">
                <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--rm-brand-forest,#166534)] whitespace-nowrap" data-node-id="16:1878">
                  All
                </Copy>
              </Region>
              <Region caption="Rent" className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex items-start min-h-[40px] overflow-clip px-[12px] py-[10px] relative rounded-[8px] shrink-0" data-node-id="16:1879" data-name="Filter">
                <Copy className="[word-break:break-word] font-sans font-normal leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="16:1880">
                  Rent
                </Copy>
              </Region>
              <Region caption="Water" className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex items-start min-h-[40px] overflow-clip px-[12px] py-[10px] relative rounded-[8px] shrink-0" data-node-id="16:1881" data-name="Filter">
                <Copy className="[word-break:break-word] font-sans font-normal leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="16:1882">
                  Water
                </Copy>
              </Region>
              <Region caption="EB" className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex items-start min-h-[40px] overflow-clip px-[12px] py-[10px] relative rounded-[8px] shrink-0" data-node-id="16:1883" data-name="Filter">
                <Copy className="[word-break:break-word] font-sans font-normal leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="16:1884">
                  EB
                </Copy>
              </Region>
            </Region>
            <Region caption="Status All statuses Method All methods Tenant All tenants House All houses Month All months Date range 01 Sep–31 Oct" className="gap-x-[12px] gap-y-[12px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[repeat(3,fit-content(100%))] relative shrink-0 w-full" data-node-id="16:1885" data-name="History filters">
              <Region caption="Status All statuses" className="col-2 content-stretch flex flex-col gap-[7px] items-start justify-self-stretch overflow-clip relative row-3 self-start shrink-0" data-node-id="16:1911" data-name="Field">
                <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="16:1912">
                  Status
                </Copy>
                <Region field="Field" caption="All statuses" className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex gap-[8px] items-center min-h-[48px] overflow-clip p-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="16:1913" data-name="Input">
                  <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-normal leading-[1.45] min-w-px not-italic relative text-[14px] text-[color:var(--rm-text-primary,#17211b)]" data-node-id="16:1914">
                    All statuses
                  </Copy>
                  <Region className="relative shrink-0 size-[18px]" data-node-id="16:3195" data-name="chevron-down">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChevronDown} />
                  </Region>
                </Region>
              </Region>
              <Region caption="Method All methods" className="col-1 content-stretch flex flex-col gap-[7px] items-start justify-self-stretch overflow-clip relative row-3 self-start shrink-0" data-node-id="16:1906" data-name="Field">
                <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="16:1907">
                  Method
                </Copy>
                <Region field="Field" caption="All methods" className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex gap-[8px] items-center min-h-[48px] overflow-clip p-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="16:1908" data-name="Input">
                  <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-normal leading-[1.45] min-w-px not-italic relative text-[14px] text-[color:var(--rm-text-primary,#17211b)]" data-node-id="16:1909">
                    All methods
                  </Copy>
                  <Region className="relative shrink-0 size-[18px]" data-node-id="16:3192" data-name="chevron-down">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChevronDown} />
                  </Region>
                </Region>
              </Region>
              <Region caption="Tenant All tenants" className="col-2 content-stretch flex flex-col gap-[7px] items-start justify-self-stretch overflow-clip relative row-2 self-start shrink-0" data-node-id="16:1901" data-name="Field">
                <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="16:1902">
                  Tenant
                </Copy>
                <Region field="Field" caption="All tenants" className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex gap-[8px] items-center min-h-[48px] overflow-clip p-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="16:1903" data-name="Input">
                  <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-normal leading-[1.45] min-w-px not-italic relative text-[14px] text-[color:var(--rm-text-primary,#17211b)]" data-node-id="16:1904">
                    All tenants
                  </Copy>
                  <Region className="relative shrink-0 size-[18px]" data-node-id="16:3189" data-name="chevron-down">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChevronDown} />
                  </Region>
                </Region>
              </Region>
              <Region caption="House All houses" className="col-1 content-stretch flex flex-col gap-[7px] items-start justify-self-stretch overflow-clip relative row-2 self-start shrink-0" data-node-id="16:1896" data-name="Field">
                <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="16:1897">
                  House
                </Copy>
                <Region field="Field" caption="All houses" className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex gap-[8px] items-center min-h-[48px] overflow-clip p-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="16:1898" data-name="Input">
                  <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-normal leading-[1.45] min-w-px not-italic relative text-[14px] text-[color:var(--rm-text-primary,#17211b)]" data-node-id="16:1899">
                    All houses
                  </Copy>
                  <Region className="relative shrink-0 size-[18px]" data-node-id="16:3186" data-name="chevron-down">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChevronDown} />
                  </Region>
                </Region>
              </Region>
              <Region caption="Month All months" className="col-2 content-stretch flex flex-col gap-[7px] items-start justify-self-stretch overflow-clip relative row-1 self-start shrink-0" data-node-id="16:1891" data-name="Field">
                <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="16:1892">
                  Month
                </Copy>
                <Region field="Field" caption="All months" className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex gap-[8px] items-center min-h-[48px] overflow-clip p-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="16:1893" data-name="Input">
                  <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-normal leading-[1.45] min-w-px not-italic relative text-[14px] text-[color:var(--rm-text-primary,#17211b)]" data-node-id="16:1894">
                    All months
                  </Copy>
                  <Region className="relative shrink-0 size-[18px]" data-node-id="16:3183" data-name="chevron-down">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChevronDown} />
                  </Region>
                </Region>
              </Region>
              <Region caption="Date range 01 Sep–31 Oct" className="col-1 content-stretch flex flex-col gap-[7px] items-start justify-self-stretch overflow-clip relative row-1 self-start shrink-0" data-node-id="16:1886" data-name="Field">
                <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="16:1887">
                  Date range
                </Copy>
                <Region field="Field" caption="01 Sep–31 Oct" className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex gap-[8px] items-center min-h-[48px] overflow-clip p-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="16:1888" data-name="Input">
                  <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-normal leading-[1.45] min-w-px not-italic relative text-[14px] text-[color:var(--rm-text-primary,#17211b)]" data-node-id="16:1889">
                    01 Sep–31 Oct
                  </Copy>
                  <Region className="relative shrink-0 size-[18px]" data-node-id="16:3180" data-name="calendar">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCalendar} />
                  </Region>
                </Region>
              </Region>
            </Region>
            <Region className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch drop-shadow-[0px_2px_4px_rgba(23,33,27,0.03)] flex flex-col gap-[16px] items-start p-[20px] relative rounded-[12px] shrink-0 w-full" data-node-id="16:1916" data-name="Payment records">
              <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[16px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="16:1917">
                Payment records
              </Copy>
              <Region caption="F1 · October rent 03 Oct 2026 · Tenant submission Approved ₹8,500" className="border-[var(--rm-border-default,#e4e7ec)] border-b border-solid content-stretch flex gap-[12px] items-center overflow-clip py-[12px] relative shrink-0 w-full" data-node-id="16:1918" data-name="Record">
                <Region caption="F1 · October rent 03 Oct 2026 · Tenant submission Approved" className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip relative" data-node-id="16:1919" data-name="Record information">
                  <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] min-w-full not-italic relative shrink-0 text-[14px] text-[color:var(--rm-text-primary,#17211b)] w-[min-content]" data-node-id="16:1920">
                    F1 · October rent
                  </Copy>
                  <Copy className="[word-break:break-word] font-sans font-normal leading-[1.45] min-w-full not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-[min-content]" data-node-id="16:1921">
                    03 Oct 2026 · Tenant submission
                  </Copy>
                  <Region caption="Approved" className="bg-[var(--rm-surface-success,#eef7f0)] content-stretch flex items-start overflow-clip px-[8px] py-[4px] relative rounded-[6px] shrink-0" data-node-id="16:1922" data-name="Status">
                    <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[11px] text-[color:var(--rm-brand-forest,#166534)] whitespace-nowrap" data-node-id="16:1923">
                      Approved
                    </Copy>
                  </Region>
                </Region>
                <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[15px] text-[color:var(--rm-text-primary,#17211b)] text-right whitespace-nowrap" data-node-id="16:1924">
                  ₹8,500
                </Copy>
              </Region>
              <Region caption="F1 · September rent 03 Sep 2026 · Manual entry Recorded ₹8,500" className="border-[var(--rm-border-default,#e4e7ec)] border-b border-solid content-stretch flex gap-[12px] items-center overflow-clip py-[12px] relative shrink-0 w-full" data-node-id="16:1925" data-name="Record">
                <Region caption="F1 · September rent 03 Sep 2026 · Manual entry Recorded" className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip relative" data-node-id="16:1926" data-name="Record information">
                  <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] min-w-full not-italic relative shrink-0 text-[14px] text-[color:var(--rm-text-primary,#17211b)] w-[min-content]" data-node-id="16:1927">
                    F1 · September rent
                  </Copy>
                  <Copy className="[word-break:break-word] font-sans font-normal leading-[1.45] min-w-full not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-[min-content]" data-node-id="16:1928">
                    03 Sep 2026 · Manual entry
                  </Copy>
                  <Region caption="Recorded" className="bg-[var(--rm-surface-success,#eef7f0)] content-stretch flex items-start overflow-clip px-[8px] py-[4px] relative rounded-[6px] shrink-0" data-node-id="16:1929" data-name="Status">
                    <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[11px] text-[color:var(--rm-brand-forest,#166534)] whitespace-nowrap" data-node-id="16:1930">
                      Recorded
                    </Copy>
                  </Region>
                </Region>
                <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[15px] text-[color:var(--rm-text-primary,#17211b)] text-right whitespace-nowrap" data-node-id="16:1931">
                  ₹8,500
                </Copy>
              </Region>
              <Region caption="F1 · September water 05 Sep 2026 · Manual entry Recorded ₹450" className="border-[var(--rm-border-default,#e4e7ec)] border-b border-solid content-stretch flex gap-[12px] items-center overflow-clip py-[12px] relative shrink-0 w-full" data-node-id="16:1932" data-name="Record">
                <Region caption="F1 · September water 05 Sep 2026 · Manual entry Recorded" className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip relative" data-node-id="16:1933" data-name="Record information">
                  <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] min-w-full not-italic relative shrink-0 text-[14px] text-[color:var(--rm-text-primary,#17211b)] w-[min-content]" data-node-id="16:1934">
                    F1 · September water
                  </Copy>
                  <Copy className="[word-break:break-word] font-sans font-normal leading-[1.45] min-w-full not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-[min-content]" data-node-id="16:1935">
                    05 Sep 2026 · Manual entry
                  </Copy>
                  <Region caption="Recorded" className="bg-[var(--rm-surface-success,#eef7f0)] content-stretch flex items-start overflow-clip px-[8px] py-[4px] relative rounded-[6px] shrink-0" data-node-id="16:1936" data-name="Status">
                    <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[11px] text-[color:var(--rm-brand-forest,#166534)] whitespace-nowrap" data-node-id="16:1937">
                      Recorded
                    </Copy>
                  </Region>
                </Region>
                <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[15px] text-[color:var(--rm-text-primary,#17211b)] text-right whitespace-nowrap" data-node-id="16:1938">
                  ₹450
                </Copy>
              </Region>
              <Region caption="F1 · October EB 18 Oct 2026 · Provider direct Informational ₹1,240" className="border-[var(--rm-border-default,#e4e7ec)] border-b border-solid content-stretch flex gap-[12px] items-center overflow-clip py-[12px] relative shrink-0 w-full" data-node-id="16:1939" data-name="Record">
                <Region caption="F1 · October EB 18 Oct 2026 · Provider direct Informational" className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip relative" data-node-id="16:1940" data-name="Record information">
                  <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] min-w-full not-italic relative shrink-0 text-[14px] text-[color:var(--rm-text-primary,#17211b)] w-[min-content]" data-node-id="16:1941">
                    F1 · October EB
                  </Copy>
                  <Copy className="[word-break:break-word] font-sans font-normal leading-[1.45] min-w-full not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-[min-content]" data-node-id="16:1942">
                    18 Oct 2026 · Provider direct
                  </Copy>
                  <Region caption="Informational" className="bg-[var(--rm-surface-info,#eff6ff)] content-stretch flex items-start overflow-clip px-[8px] py-[4px] relative rounded-[6px] shrink-0" data-node-id="16:1943" data-name="Status">
                    <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[11px] text-[color:var(--rm-status-info,#2563eb)] whitespace-nowrap" data-node-id="16:1944">
                      Informational
                    </Copy>
                  </Region>
                </Region>
                <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[15px] text-[color:var(--rm-text-primary,#17211b)] text-right whitespace-nowrap" data-node-id="16:1945">
                  ₹1,240
                </Copy>
              </Region>
            </Region>
            <Region caption="Provider-direct EB is informational and excluded from owner collections. Pending submissions are not received amounts." className="bg-[var(--rm-surface-info,#eff6ff)] content-stretch flex gap-[10px] items-start overflow-clip p-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="16:1946" data-name="Inline feedback">
              <Region className="relative shrink-0 size-[18px]" data-node-id="16:3198" data-name="info">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInfo} />
              </Region>
              <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-normal leading-[1.45] min-w-px not-italic relative text-[13px] text-[color:var(--rm-status-info,#2563eb)]" data-node-id="16:1948">
                Provider-direct EB is informational and excluded from owner collections. Pending submissions are not received amounts.
              </Copy>
            </Region>
            <Button className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex items-center justify-center min-h-[48px] overflow-clip px-[16px] py-[12px] relative rounded-[8px] shrink-0 w-full" label="View monthly reports" />
          </Region>
        </Region>
        <Region caption="Dashboard Houses Approvals · 3 More" className="bg-[var(--rm-surface-card,white)] border-[var(--rm-border-default,#e4e7ec)] border-solid border-t content-stretch flex h-[86px] items-start overflow-clip pb-[24px] pt-[10px] px-[12px] relative shrink-0 w-full" data-node-id="16:1951" data-name="Admin navigation">
          <Region caption="Dashboard" className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-center min-w-px overflow-clip relative" data-node-id="16:1952" data-name="Navigation item">
            <Region className="relative shrink-0 size-[20px]" data-node-id="16:3201" data-name="layout-dashboard">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLayoutDashboard} />
            </Region>
            <Copy className="[word-break:break-word] font-sans font-normal leading-[normal] not-italic relative shrink-0 text-[10px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="16:1954">
              Dashboard
            </Copy>
          </Region>
          <Region caption="Houses" className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-center min-w-px overflow-clip relative" data-node-id="16:1955" data-name="Navigation item">
            <Region className="relative shrink-0 size-[20px]" data-node-id="16:3204" data-name="house">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHouse} />
            </Region>
            <Copy className="[word-break:break-word] font-sans font-normal leading-[normal] not-italic relative shrink-0 text-[10px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="16:1957">
              Houses
            </Copy>
          </Region>
          <Region caption="Approvals · 3" className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-center min-w-px overflow-clip relative" data-node-id="16:1958" data-name="Navigation item">
            <Region className="relative shrink-0 size-[20px]" data-node-id="16:3207" data-name="badge-check">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBadgeCheck} />
            </Region>
            <Copy className="[word-break:break-word] font-sans font-normal leading-[normal] not-italic relative shrink-0 text-[10px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="16:1960">
              Approvals · 3
            </Copy>
          </Region>
          <Region caption="More" className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-center min-w-px overflow-clip relative" data-node-id="16:1961" data-name="Navigation item">
            <Region className="relative shrink-0 size-[20px]" data-node-id="16:3210" data-name="menu">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMenu} />
            </Region>
            <Copy className="[word-break:break-word] font-sans font-normal leading-[normal] not-italic relative shrink-0 text-[10px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="16:1963">
              More
            </Copy>
          </Region>
        </Region>
      </Region>
    </Region>
  );
}
