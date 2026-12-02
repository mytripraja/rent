import { Region, Copy } from '../ScreenControls'
const imgIosSignal = "/frame-icons/16_3255.svg";
const imgIosWifiSignal = "/frame-icons/16_3258.svg";
const imgIosBatteryFull = "/frame-icons/16_3261.svg";
const imgBuilding2 = "/frame-icons/16_3264.svg";
const imgBell = "/frame-icons/16_3267.svg";
const imgPlus = "/frame-icons/16_3270.svg";
const imgSearch = "/frame-icons/16_3273.svg";
const imgLayoutDashboard = "/frame-icons/16_3276.svg";
const imgHouse = "/frame-icons/16_3279.svg";
const imgBadgeCheck = "/frame-icons/16_3282.svg";
const imgMenu = "/frame-icons/16_3285.svg";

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

export default function Component13MobileMaintenanceList() {
  return (
    <Region className="bg-[var(--rm-surface-background,#f7f8fa)] content-stretch flex items-start relative size-full" data-node-id="16:2079" data-name="13 / Mobile — Maintenance list">
      <Region className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-[844px] min-w-px relative" data-node-id="16:2080" data-name="Workspace">
        <Region caption="9:41" className="content-stretch flex h-[44px] items-center justify-between overflow-clip px-[24px] relative shrink-0 w-full" data-node-id="16:2081" data-name="System status">
          <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] whitespace-nowrap" data-node-id="16:2082">
            9:41
          </Copy>
          <Region className="content-stretch flex gap-[5px] items-start overflow-clip relative shrink-0" data-node-id="16:2083" data-name="Device status">
            <Region className="relative shrink-0 size-[18px]" data-node-id="16:3255" data-name="ios-signal">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosSignal} />
            </Region>
            <Region className="relative shrink-0 size-[18px]" data-node-id="16:3258" data-name="ios-wifi-signal">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosWifiSignal} />
            </Region>
            <Region className="h-[18px] relative shrink-0 w-[25px]" data-node-id="16:3261" data-name="ios-battery-full">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosBatteryFull} />
            </Region>
          </Region>
        </Region>
        <Region caption="Ananya Residences MS" className="bg-[var(--rm-surface-card,white)] border-[var(--rm-border-default,#e4e7ec)] border-b border-solid content-stretch flex h-[56px] items-center justify-between overflow-clip px-[20px] relative shrink-0 w-full" data-node-id="16:2087" data-name="App bar">
          <Region caption="Ananya Residences" className="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0" data-node-id="16:2088" data-name="Property identity">
            <Region className="relative shrink-0 size-[20px]" data-node-id="16:3264" data-name="building-2">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBuilding2} />
            </Region>
            <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] whitespace-nowrap" data-node-id="16:2090">
              Ananya Residences
            </Copy>
          </Region>
          <Region caption="MS" className="content-stretch flex gap-[16px] items-center overflow-clip relative shrink-0" data-node-id="16:2091" data-name="Utilities">
            <Region className="relative shrink-0 size-[20px]" data-node-id="16:3267" data-name="bell">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBell} />
            </Region>
            <Region caption="MS" className="bg-[var(--rm-surface-success,#eef7f0)] content-stretch flex items-center justify-center overflow-clip relative rounded-[100px] shrink-0 size-[32px]" data-node-id="16:2093" data-name="Profile">
              <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[11px] text-[color:var(--rm-brand-forest,#166534)] whitespace-nowrap" data-node-id="16:2094">
                MS
              </Copy>
            </Region>
          </Region>
        </Region>
        <Region className="content-stretch flex flex-col gap-[24px] items-start min-h-[658px] p-[20px] relative shrink-0 w-full" data-node-id="16:2095" data-name="Page content">
          <Region caption="PROPERTY WORKSPACE Maintenance 3 requests · keep every home running well" className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-node-id="16:2096" data-name="Page heading">
            <Region caption="PROPERTY WORKSPACE Maintenance 3 requests · keep every home running well" className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-start leading-[1.45] min-w-px not-italic overflow-clip relative" data-node-id="16:2097" data-name="Heading copy">
              <Copy className="font-sans font-semibold relative shrink-0 text-[11px] text-[color:var(--rm-brand-forest,#166534)] w-full" data-node-id="16:2098">
                PROPERTY WORKSPACE
              </Copy>
              <Copy className="font-sans font-semibold relative shrink-0 text-[24px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="16:2099">
                Maintenance
              </Copy>
              <Copy className="font-sans font-normal relative shrink-0 text-[13px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="16:2100">
                3 requests · keep every home running well
              </Copy>
            </Region>
          </Region>
          <Region caption="Create request" className="bg-[var(--rm-action-primary,#16a34a)] border border-[var(--rm-surface-card,white)] border-solid content-stretch flex gap-[8px] items-center justify-center min-h-[48px] overflow-clip px-[16px] py-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="16:2101" data-name="Action">
            <Region className="relative shrink-0 size-[18px]" data-node-id="16:3270" data-name="plus">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgPlus} />
            </Region>
            <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[normal] min-w-px not-italic relative text-[14px] text-[color:var(--rm-text-primary,#17211b)] text-center" data-node-id="16:2103">
              Create request
            </Copy>
          </Region>
          <Region className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full" data-node-id="16:2104" data-name="Content regions">
            <Region caption="Search requests House, tenant or request number" className="content-stretch flex flex-col gap-[7px] items-start overflow-clip relative shrink-0 w-full" data-node-id="16:2105" data-name="Field">
              <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="16:2106">
                Search requests
              </Copy>
              <Region field="Field" caption="House, tenant or request number" className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex gap-[8px] items-center min-h-[48px] overflow-clip p-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="16:2107" data-name="Input">
                <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-normal leading-[1.45] min-w-px not-italic relative text-[14px] text-[color:var(--rm-text-secondary,#667085)]" data-node-id="16:2108">
                  House, tenant or request number
                </Copy>
                <Region className="relative shrink-0 size-[18px]" data-node-id="16:3273" data-name="search">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSearch} />
                </Region>
              </Region>
            </Region>
            <Region caption="All 3 Open 1 In progress 1 Completed 1" className="content-start flex flex-wrap gap-[6px] items-start overflow-clip relative shrink-0 w-full" data-node-id="16:2110" data-name="Filters">
              <Region caption="All 3" className="bg-[var(--rm-surface-success,#eef7f0)] border border-[var(--rm-brand-forest,#166534)] border-solid content-stretch flex items-start min-h-[40px] overflow-clip px-[12px] py-[10px] relative rounded-[8px] shrink-0" data-node-id="16:2111" data-name="Filter">
                <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--rm-brand-forest,#166534)] whitespace-nowrap" data-node-id="16:2112">
                  All 3
                </Copy>
              </Region>
              <Region caption="Open 1" className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex items-start min-h-[40px] overflow-clip px-[12px] py-[10px] relative rounded-[8px] shrink-0" data-node-id="16:2113" data-name="Filter">
                <Copy className="[word-break:break-word] font-sans font-normal leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="16:2114">
                  Open 1
                </Copy>
              </Region>
              <Region caption="In progress 1" className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex items-start min-h-[40px] overflow-clip px-[12px] py-[10px] relative rounded-[8px] shrink-0" data-node-id="16:2115" data-name="Filter">
                <Copy className="[word-break:break-word] font-sans font-normal leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="16:2116">
                  In progress 1
                </Copy>
              </Region>
              <Region caption="Completed 1" className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex items-start min-h-[40px] overflow-clip px-[12px] py-[10px] relative rounded-[8px] shrink-0" data-node-id="16:2117" data-name="Filter">
                <Copy className="[word-break:break-word] font-sans font-normal leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="16:2118">
                  Completed 1
                </Copy>
              </Region>
            </Region>
            <Region className="gap-x-[16px] gap-y-[16px] grid grid-cols-[repeat(1,minmax(0,1fr))] grid-rows-[repeat(3,fit-content(100%))] relative shrink-0 w-full" data-node-id="16:2119" data-name="Maintenance requests">
              <Region caption="Bedroom window latch Completed S1 · Meena Subramanian · M-103 Resolved 18 Oct 2026" className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid col-1 content-stretch drop-shadow-[0px_2px_4px_rgba(23,33,27,0.03)] flex flex-col gap-[16px] items-start justify-self-stretch p-[20px] relative rounded-[12px] row-3 self-start shrink-0" data-node-id="16:2136" data-name="Bedroom window latch">
                <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] min-w-full not-italic relative shrink-0 text-[16px] text-[color:var(--rm-text-primary,#17211b)] w-[min-content]" data-node-id="16:2137">
                  Bedroom window latch
                </Copy>
                <Region caption="Completed" className="bg-[var(--rm-surface-success,#eef7f0)] content-stretch flex items-start overflow-clip px-[8px] py-[4px] relative rounded-[6px] shrink-0" data-node-id="16:2138" data-name="Status">
                  <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[11px] text-[color:var(--rm-brand-forest,#166534)] whitespace-nowrap" data-node-id="16:2139">
                    Completed
                  </Copy>
                </Region>
                <Copy className="[word-break:break-word] font-sans font-normal leading-[1.45] min-w-full not-italic relative shrink-0 text-[14px] text-[color:var(--rm-text-primary,#17211b)] w-[min-content]" data-node-id="16:2140">
                  S1 · Meena Subramanian · M-103
                </Copy>
                <Copy className="[word-break:break-word] font-sans font-normal leading-[1.45] min-w-full not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-[min-content]" data-node-id="16:2141">
                  Resolved 18 Oct 2026
                </Copy>
                <Button className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex items-center justify-center min-h-[48px] overflow-clip px-[16px] py-[12px] relative rounded-[8px] shrink-0 w-full" label="View request" />
              </Region>
              <Region caption="Hall light not working Open F3 · Karthik Selvan · M-105 Normal priority · reported 20 Oct" className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid col-1 content-stretch drop-shadow-[0px_2px_4px_rgba(23,33,27,0.03)] flex flex-col gap-[16px] items-start justify-self-stretch p-[20px] relative rounded-[12px] row-2 self-start shrink-0" data-node-id="16:2128" data-name="Hall light not working">
                <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] min-w-full not-italic relative shrink-0 text-[16px] text-[color:var(--rm-text-primary,#17211b)] w-[min-content]" data-node-id="16:2129">
                  Hall light not working
                </Copy>
                <Region caption="Open" className="bg-[var(--rm-surface-info,#eff6ff)] content-stretch flex items-start overflow-clip px-[8px] py-[4px] relative rounded-[6px] shrink-0" data-node-id="16:2130" data-name="Status">
                  <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[11px] text-[color:var(--rm-status-info,#2563eb)] whitespace-nowrap" data-node-id="16:2131">
                    Open
                  </Copy>
                </Region>
                <Copy className="[word-break:break-word] font-sans font-normal leading-[1.45] min-w-full not-italic relative shrink-0 text-[14px] text-[color:var(--rm-text-primary,#17211b)] w-[min-content]" data-node-id="16:2132">
                  F3 · Karthik Selvan · M-105
                </Copy>
                <Copy className="[word-break:break-word] font-sans font-normal leading-[1.45] min-w-full not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-[min-content]" data-node-id="16:2133">
                  Normal priority · reported 20 Oct
                </Copy>
                <Button className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex items-center justify-center min-h-[48px] overflow-clip px-[16px] py-[12px] relative rounded-[8px] shrink-0 w-full" label="View request" />
              </Region>
              <Region caption="Kitchen tap leak In progress F1 · Arun Kumar · M-104 Normal priority · reported 19 Oct" className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid col-1 content-stretch drop-shadow-[0px_2px_4px_rgba(23,33,27,0.03)] flex flex-col gap-[16px] items-start justify-self-stretch p-[20px] relative rounded-[12px] row-1 self-start shrink-0" data-node-id="16:2120" data-name="Kitchen tap leak">
                <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] min-w-full not-italic relative shrink-0 text-[16px] text-[color:var(--rm-text-primary,#17211b)] w-[min-content]" data-node-id="16:2121">
                  Kitchen tap leak
                </Copy>
                <Region caption="In progress" className="bg-[var(--rm-surface-warning,#fffaeb)] content-stretch flex items-start overflow-clip px-[8px] py-[4px] relative rounded-[6px] shrink-0" data-node-id="16:2122" data-name="Status">
                  <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[11px] text-[color:var(--rm-text-warning,#92400e)] whitespace-nowrap" data-node-id="16:2123">
                    In progress
                  </Copy>
                </Region>
                <Copy className="[word-break:break-word] font-sans font-normal leading-[1.45] min-w-full not-italic relative shrink-0 text-[14px] text-[color:var(--rm-text-primary,#17211b)] w-[min-content]" data-node-id="16:2124">
                  F1 · Arun Kumar · M-104
                </Copy>
                <Copy className="[word-break:break-word] font-sans font-normal leading-[1.45] min-w-full not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-[min-content]" data-node-id="16:2125">
                  Normal priority · reported 19 Oct
                </Copy>
                <Button className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex items-center justify-center min-h-[48px] overflow-clip px-[16px] py-[12px] relative rounded-[8px] shrink-0 w-full" label="View request" />
              </Region>
            </Region>
          </Region>
        </Region>
        <Region caption="Dashboard Houses Approvals · 3 More" className="bg-[var(--rm-surface-card,white)] border-[var(--rm-border-default,#e4e7ec)] border-solid border-t content-stretch flex h-[86px] items-start overflow-clip pb-[24px] pt-[10px] px-[12px] relative shrink-0 w-full" data-node-id="16:2144" data-name="Admin navigation">
          <Region caption="Dashboard" className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-center min-w-px overflow-clip relative" data-node-id="16:2145" data-name="Navigation item">
            <Region className="relative shrink-0 size-[20px]" data-node-id="16:3276" data-name="layout-dashboard">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLayoutDashboard} />
            </Region>
            <Copy className="[word-break:break-word] font-sans font-normal leading-[normal] not-italic relative shrink-0 text-[10px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="16:2147">
              Dashboard
            </Copy>
          </Region>
          <Region caption="Houses" className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-center min-w-px overflow-clip relative" data-node-id="16:2148" data-name="Navigation item">
            <Region className="relative shrink-0 size-[20px]" data-node-id="16:3279" data-name="house">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHouse} />
            </Region>
            <Copy className="[word-break:break-word] font-sans font-normal leading-[normal] not-italic relative shrink-0 text-[10px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="16:2150">
              Houses
            </Copy>
          </Region>
          <Region caption="Approvals · 3" className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-center min-w-px overflow-clip relative" data-node-id="16:2151" data-name="Navigation item">
            <Region className="relative shrink-0 size-[20px]" data-node-id="16:3282" data-name="badge-check">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBadgeCheck} />
            </Region>
            <Copy className="[word-break:break-word] font-sans font-normal leading-[normal] not-italic relative shrink-0 text-[10px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="16:2153">
              Approvals · 3
            </Copy>
          </Region>
          <Region caption="More" className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-center min-w-px overflow-clip relative" data-node-id="16:2154" data-name="Navigation item">
            <Region className="relative shrink-0 size-[20px]" data-node-id="16:3285" data-name="menu">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMenu} />
            </Region>
            <Copy className="[word-break:break-word] font-sans font-normal leading-[normal] not-italic relative shrink-0 text-[10px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="16:2156">
              More
            </Copy>
          </Region>
        </Region>
      </Region>
    </Region>
  );
}
