import { Region, Copy } from '../ScreenControls'
const imgIosSignal = "/frame-icons/16_3213.svg";
const imgIosWifiSignal = "/frame-icons/16_3216.svg";
const imgIosBatteryFull = "/frame-icons/16_3219.svg";
const imgBuilding2 = "/frame-icons/16_3222.svg";
const imgBell = "/frame-icons/16_3225.svg";
const imgPlus = "/frame-icons/16_3228.svg";
const imgLayoutDashboard = "/frame-icons/16_3231.svg";
const imgHouse = "/frame-icons/16_3234.svg";
const imgBadgeCheck = "/frame-icons/16_3237.svg";
const imgMenu = "/frame-icons/16_3240.svg";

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

export default function Component12MobileNoticeFeed() {
  return (
    <Region className="bg-[var(--rm-surface-background,#f7f8fa)] content-stretch flex items-start relative size-full" data-node-id="16:1968" data-name="12 / Mobile — Notice feed">
      <Region className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-[844px] min-w-px relative" data-node-id="16:1969" data-name="Workspace">
        <Region caption="9:41" className="content-stretch flex h-[44px] items-center justify-between overflow-clip px-[24px] relative shrink-0 w-full" data-node-id="16:1970" data-name="System status">
          <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] whitespace-nowrap" data-node-id="16:1971">
            9:41
          </Copy>
          <Region className="content-stretch flex gap-[5px] items-start overflow-clip relative shrink-0" data-node-id="16:1972" data-name="Device status">
            <Region className="relative shrink-0 size-[18px]" data-node-id="16:3213" data-name="ios-signal">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosSignal} />
            </Region>
            <Region className="relative shrink-0 size-[18px]" data-node-id="16:3216" data-name="ios-wifi-signal">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosWifiSignal} />
            </Region>
            <Region className="h-[18px] relative shrink-0 w-[25px]" data-node-id="16:3219" data-name="ios-battery-full">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosBatteryFull} />
            </Region>
          </Region>
        </Region>
        <Region caption="Ananya Residences MS" className="bg-[var(--rm-surface-card,white)] border-[var(--rm-border-default,#e4e7ec)] border-b border-solid content-stretch flex h-[56px] items-center justify-between overflow-clip px-[20px] relative shrink-0 w-full" data-node-id="16:1976" data-name="App bar">
          <Region caption="Ananya Residences" className="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0" data-node-id="16:1977" data-name="Property identity">
            <Region className="relative shrink-0 size-[20px]" data-node-id="16:3222" data-name="building-2">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBuilding2} />
            </Region>
            <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] whitespace-nowrap" data-node-id="16:1979">
              Ananya Residences
            </Copy>
          </Region>
          <Region caption="MS" className="content-stretch flex gap-[16px] items-center overflow-clip relative shrink-0" data-node-id="16:1980" data-name="Utilities">
            <Region className="relative shrink-0 size-[20px]" data-node-id="16:3225" data-name="bell">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBell} />
            </Region>
            <Region caption="MS" className="bg-[var(--rm-surface-success,#eef7f0)] content-stretch flex items-center justify-center overflow-clip relative rounded-[100px] shrink-0 size-[32px]" data-node-id="16:1982" data-name="Profile">
              <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[11px] text-[color:var(--rm-brand-forest,#166534)] whitespace-nowrap" data-node-id="16:1983">
                MS
              </Copy>
            </Region>
          </Region>
        </Region>
        <Region className="content-stretch flex flex-col gap-[24px] items-start min-h-[658px] p-[20px] relative shrink-0 w-full" data-node-id="16:1984" data-name="Page content">
          <Region caption="PROPERTY WORKSPACE Notices Updates for Ananya Residences" className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-node-id="16:1985" data-name="Page heading">
            <Region caption="PROPERTY WORKSPACE Notices Updates for Ananya Residences" className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-start leading-[1.45] min-w-px not-italic overflow-clip relative" data-node-id="16:1986" data-name="Heading copy">
              <Copy className="font-sans font-semibold relative shrink-0 text-[11px] text-[color:var(--rm-brand-forest,#166534)] w-full" data-node-id="16:1987">
                PROPERTY WORKSPACE
              </Copy>
              <Copy className="font-sans font-semibold relative shrink-0 text-[24px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="16:1988">
                Notices
              </Copy>
              <Copy className="font-sans font-normal relative shrink-0 text-[13px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="16:1989">
                Updates for Ananya Residences
              </Copy>
            </Region>
          </Region>
          <Region caption="Create notice" className="bg-[var(--rm-action-primary,#16a34a)] border border-[var(--rm-surface-card,white)] border-solid content-stretch flex gap-[8px] items-center justify-center min-h-[48px] overflow-clip px-[16px] py-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="16:1990" data-name="Action">
            <Region className="relative shrink-0 size-[18px]" data-node-id="16:3228" data-name="plus">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgPlus} />
            </Region>
            <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[normal] min-w-px not-italic relative text-[14px] text-[color:var(--rm-text-primary,#17211b)] text-center" data-node-id="16:1992">
              Create notice
            </Copy>
          </Region>
          <Region className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full" data-node-id="16:1993" data-name="Content regions">
            <Region caption="Published Drafts · concept Scheduled · concept" className="content-start flex flex-wrap gap-[6px] items-start overflow-clip relative shrink-0 w-full" data-node-id="16:1994" data-name="Filters">
              <Region caption="Published" className="bg-[var(--rm-surface-success,#eef7f0)] border border-[var(--rm-brand-forest,#166534)] border-solid content-stretch flex items-start min-h-[40px] overflow-clip px-[12px] py-[10px] relative rounded-[8px] shrink-0" data-node-id="16:1995" data-name="Filter">
                <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--rm-brand-forest,#166534)] whitespace-nowrap" data-node-id="16:1996">
                  Published
                </Copy>
              </Region>
              <Region caption="Drafts · concept" className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex items-start min-h-[40px] overflow-clip px-[12px] py-[10px] relative rounded-[8px] shrink-0" data-node-id="16:1997" data-name="Filter">
                <Copy className="[word-break:break-word] font-sans font-normal leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="16:1998">
                  Drafts · concept
                </Copy>
              </Region>
              <Region caption="Scheduled · concept" className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex items-start min-h-[40px] overflow-clip px-[12px] py-[10px] relative rounded-[8px] shrink-0" data-node-id="16:1999" data-name="Filter">
                <Copy className="[word-break:break-word] font-sans font-normal leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="16:2000">
                  Scheduled · concept
                </Copy>
              </Region>
            </Region>
            <Region className="gap-x-[20px] gap-y-[20px] grid grid-cols-[repeat(1,minmax(0,1fr))] grid-rows-[repeat(3,fit-content(100%))] relative shrink-0 w-full" data-node-id="16:2001" data-name="Notice feed">
              <Region className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid col-1 content-stretch drop-shadow-[0px_2px_4px_rgba(23,33,27,0.03)] flex flex-col gap-[16px] items-start justify-self-stretch p-[20px] relative rounded-[12px] row-3 self-start shrink-0" data-node-id="16:2020" data-name="Lift service completed">
                <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] min-w-full not-italic relative shrink-0 text-[16px] text-[color:var(--rm-text-primary,#17211b)] w-[min-content]" data-node-id="16:2021">
                  Lift service completed
                </Copy>
                <Copy className="[word-break:break-word] font-sans font-normal leading-[1.45] min-w-full not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-[min-content]" data-node-id="16:2022">
                  12 Oct 2026 · All houses
                </Copy>
                <Copy className="[word-break:break-word] font-sans font-normal leading-[1.45] min-w-full not-italic relative shrink-0 text-[14px] text-[color:var(--rm-text-primary,#17211b)] w-[min-content]" data-node-id="16:2023">
                  The scheduled lift service is complete. Please contact the maintenance desk if you notice any unusual sound or interruption.
                </Copy>
                <Region caption="Published" className="bg-[var(--rm-surface-success,#eef7f0)] content-stretch flex items-start overflow-clip px-[8px] py-[4px] relative rounded-[6px] shrink-0" data-node-id="16:2024" data-name="Status">
                  <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[11px] text-[color:var(--rm-brand-forest,#166534)] whitespace-nowrap" data-node-id="16:2025">
                    Published
                  </Copy>
                </Region>
              </Region>
              <Region className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid col-1 content-stretch drop-shadow-[0px_2px_4px_rgba(23,33,27,0.03)] flex flex-col gap-[16px] items-start justify-self-stretch p-[20px] relative rounded-[12px] row-2 self-start shrink-0" data-node-id="16:2014" data-name="Keep common areas clear">
                <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] min-w-full not-italic relative shrink-0 text-[16px] text-[color:var(--rm-text-primary,#17211b)] w-[min-content]" data-node-id="16:2015">
                  Keep common areas clear
                </Copy>
                <Copy className="[word-break:break-word] font-sans font-normal leading-[1.45] min-w-full not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-[min-content]" data-node-id="16:2016">
                  18 Oct 2026 · All houses
                </Copy>
                <Copy className="[word-break:break-word] font-sans font-normal leading-[1.45] min-w-full not-italic relative shrink-0 text-[14px] text-[color:var(--rm-text-primary,#17211b)] w-[min-content]" data-node-id="16:2017">
                  Please keep corridors and staircases clear of footwear, boxes and bicycles so every resident can move safely.
                </Copy>
                <Region caption="Published" className="bg-[var(--rm-surface-success,#eef7f0)] content-stretch flex items-start overflow-clip px-[8px] py-[4px] relative rounded-[6px] shrink-0" data-node-id="16:2018" data-name="Status">
                  <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[11px] text-[color:var(--rm-brand-forest,#166534)] whitespace-nowrap" data-node-id="16:2019">
                    Published
                  </Copy>
                </Region>
              </Region>
              <Region className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid col-1 content-stretch drop-shadow-[0px_2px_4px_rgba(23,33,27,0.03)] flex flex-col gap-[16px] items-start justify-self-stretch p-[20px] relative rounded-[12px] row-1 self-start shrink-0" data-node-id="16:2002" data-name="Water supply interruption">
                <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] min-w-full not-italic relative shrink-0 text-[16px] text-[color:var(--rm-text-primary,#17211b)] w-[min-content]" data-node-id="16:2003">
                  Water supply interruption
                </Copy>
                <Region caption="Published" className="bg-[var(--rm-surface-success,#eef7f0)] content-stretch flex items-start overflow-clip px-[8px] py-[4px] relative rounded-[6px] shrink-0" data-node-id="16:2004" data-name="Status">
                  <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[11px] text-[color:var(--rm-brand-forest,#166534)] whitespace-nowrap" data-node-id="16:2005">
                    Published
                  </Copy>
                </Region>
                <Copy className="[word-break:break-word] font-sans font-normal leading-[1.45] min-w-full not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-[min-content]" data-node-id="16:2006">
                  20 Oct 2026 · All houses · Meera Shah
                </Copy>
                <Copy className="[word-break:break-word] font-sans font-normal leading-[1.45] min-w-full not-italic relative shrink-0 text-[14px] text-[color:var(--rm-text-primary,#17211b)] w-[min-content]" data-node-id="16:2007">
                  The building water supply will be paused on 21 Oct 2026 from 10:00 AM to 12:00 PM for tank cleaning. Please store enough water in advance and keep all taps closed during the interruption. Supply will resume once cleaning and safety checks are complete. Thank you for your cooperation.
                </Copy>
                <Region caption="Tank_Cleaning_Schedule.pdf PDF attachment" className="border-[var(--rm-border-default,#e4e7ec)] border-b border-solid content-stretch flex items-center overflow-clip py-[12px] relative shrink-0 w-full" data-node-id="16:2008" data-name="Record">
                  <Region caption="Tank_Cleaning_Schedule.pdf PDF attachment" className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[1.45] min-w-px not-italic overflow-clip relative" data-node-id="16:2009" data-name="Record information">
                    <Copy className="font-sans font-semibold relative shrink-0 text-[14px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="16:2010">
                      Tank_Cleaning_Schedule.pdf
                    </Copy>
                    <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="16:2011">
                      PDF attachment
                    </Copy>
                  </Region>
                </Region>
                <Button className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex items-center justify-center min-h-[48px] overflow-clip px-[16px] py-[12px] relative rounded-[8px] shrink-0 w-full" label="Read full notice" />
              </Region>
            </Region>
          </Region>
        </Region>
        <Region caption="Dashboard Houses Approvals · 3 More" className="bg-[var(--rm-surface-card,white)] border-[var(--rm-border-default,#e4e7ec)] border-solid border-t content-stretch flex h-[86px] items-start overflow-clip pb-[24px] pt-[10px] px-[12px] relative shrink-0 w-full" data-node-id="16:2026" data-name="Admin navigation">
          <Region caption="Dashboard" className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-center min-w-px overflow-clip relative" data-node-id="16:2027" data-name="Navigation item">
            <Region className="relative shrink-0 size-[20px]" data-node-id="16:3231" data-name="layout-dashboard">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLayoutDashboard} />
            </Region>
            <Copy className="[word-break:break-word] font-sans font-normal leading-[normal] not-italic relative shrink-0 text-[10px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="16:2029">
              Dashboard
            </Copy>
          </Region>
          <Region caption="Houses" className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-center min-w-px overflow-clip relative" data-node-id="16:2030" data-name="Navigation item">
            <Region className="relative shrink-0 size-[20px]" data-node-id="16:3234" data-name="house">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHouse} />
            </Region>
            <Copy className="[word-break:break-word] font-sans font-normal leading-[normal] not-italic relative shrink-0 text-[10px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="16:2032">
              Houses
            </Copy>
          </Region>
          <Region caption="Approvals · 3" className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-center min-w-px overflow-clip relative" data-node-id="16:2033" data-name="Navigation item">
            <Region className="relative shrink-0 size-[20px]" data-node-id="16:3237" data-name="badge-check">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBadgeCheck} />
            </Region>
            <Copy className="[word-break:break-word] font-sans font-normal leading-[normal] not-italic relative shrink-0 text-[10px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="16:2035">
              Approvals · 3
            </Copy>
          </Region>
          <Region caption="More" className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-center min-w-px overflow-clip relative" data-node-id="16:2036" data-name="Navigation item">
            <Region className="relative shrink-0 size-[20px]" data-node-id="16:3240" data-name="menu">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMenu} />
            </Region>
            <Copy className="[word-break:break-word] font-sans font-normal leading-[normal] not-italic relative shrink-0 text-[10px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="16:2038">
              More
            </Copy>
          </Region>
        </Region>
      </Region>
    </Region>
  );
}
