import { Region, Copy } from '../ScreenControls'
const imgArrowLeft = "/frame-icons/16_2874.svg";
const imgChevronDown = "/frame-icons/16_2880.svg";

type ButtonProps = {
  className?: string;
  label?: string;
  state?: "Default";
  type?: "Primary" | "Secondary";
};

function Button({ className, label = "Action", state = "Default", type = "Primary" }: ButtonProps) {
  const isSecondaryAndDefault = type === "Secondary" && state === "Default";
  return (
    <div className={className || `border border-solid content-stretch flex items-center justify-center min-h-[48px] overflow-clip px-[16px] py-[12px] relative rounded-[8px] w-[392px] ${isSecondaryAndDefault ? String.raw`bg-[var(--rm-surface-card,white)] border-[var(--rm-border-default,#e4e7ec)]` : String.raw`bg-[var(--rm-action-primary,black)] border-[var(--rm-surface-card,white)]`}`} id={isSecondaryAndDefault ? "node-17_1589" : "node-17_1586"}>
      {type === "Primary" && state === "Default" && (
        <p className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[normal] min-w-px not-italic relative text-[14px] text-[color:var(--rm-text-on-action,#052e16)] text-center" data-node-id="17:1585">
          {label}
        </p>
      )}
      {isSecondaryAndDefault && (
        <p className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[normal] min-w-px not-italic relative text-[14px] text-[color:var(--rm-brand-forest,black)] text-center" data-node-id="17:1588">
          {label}
        </p>
      )}
    </div>
  );
}

export default function Component05MobileAddATenant() {
  return (
    <Region className="bg-[var(--rm-surface-background,#f7f8fa)] content-stretch flex flex-col gap-[24px] items-start pb-[36px] pt-[56px] px-[20px] relative size-full" data-node-id="16:835" data-name="05 / Mobile — Add a tenant">
      <Region caption="Ananya Residences / Owner" className="content-stretch flex gap-[10px] items-center min-h-[44px] overflow-clip relative shrink-0 w-full" data-node-id="16:836" data-name="Return navigation">
        <Region className="relative shrink-0 size-[20px]" data-node-id="16:2874" data-name="arrow-left">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgArrowLeft} />
        </Region>
        <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[1.45] min-w-px not-italic relative text-[13px] text-[color:var(--rm-brand-forest,#166534)]" data-node-id="16:838">
          Ananya Residences / Owner
        </Copy>
      </Region>
      <Region caption="Add a tenant Owner-only · secure login setup is separate" className="[word-break:break-word] content-stretch flex flex-col gap-[6px] items-start leading-[1.45] not-italic overflow-clip relative shrink-0 w-full" data-node-id="16:839" data-name="Focused page heading">
        <Copy className="font-sans font-semibold relative shrink-0 text-[24px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="16:840">
          Add a tenant
        </Copy>
        <Copy className="font-sans font-normal relative shrink-0 text-[13px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="16:841">
          Owner-only · secure login setup is separate
        </Copy>
      </Region>
      <Region className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="16:842" data-name="Focused page content">
        <Region className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch drop-shadow-[0px_2px_4px_rgba(23,33,27,0.03)] flex flex-col gap-[16px] items-start p-[20px] relative rounded-[12px] shrink-0 w-full" data-node-id="16:843" data-name="Card">
          <Region caption="Full name Lakshmi Venkataraman" className="content-stretch flex flex-col gap-[7px] items-start overflow-clip relative shrink-0 w-full" data-node-id="16:844" data-name="Field">
            <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="16:845">
              Full name
            </Copy>
            <Region field="Field" caption="Lakshmi Venkataraman" className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex items-center min-h-[48px] overflow-clip p-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="16:846" data-name="Input">
              <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-normal leading-[1.45] min-w-px not-italic relative text-[14px] text-[color:var(--rm-text-primary,#17211b)]" data-node-id="16:847">
                Lakshmi Venkataraman
              </Copy>
            </Region>
          </Region>
          <Region caption="Phone +91 90000 01006" className="content-stretch flex flex-col gap-[7px] items-start overflow-clip relative shrink-0 w-full" data-node-id="16:848" data-name="Field">
            <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="16:849">
              Phone
            </Copy>
            <Region field="Field" caption="+91 90000 01006" className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex items-center min-h-[48px] overflow-clip p-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="16:850" data-name="Input">
              <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-normal leading-[1.45] min-w-px not-italic relative text-[14px] text-[color:var(--rm-text-primary,#17211b)]" data-node-id="16:851">
                +91 90000 01006
              </Copy>
            </Region>
          </Region>
          <Region caption="Email lakshmi@example.test" className="content-stretch flex flex-col gap-[7px] items-start overflow-clip relative shrink-0 w-full" data-node-id="16:852" data-name="Field">
            <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="16:853">
              Email
            </Copy>
            <Region field="Field" caption="lakshmi@example.test" className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex items-center min-h-[48px] overflow-clip p-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="16:854" data-name="Input">
              <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-normal leading-[1.45] min-w-px not-italic relative text-[14px] text-[color:var(--rm-text-primary,#17211b)]" data-node-id="16:855">
                lakshmi@example.test
              </Copy>
            </Region>
          </Region>
          <Region caption="Assign house S3 · Vacant · ₹8,500 / month" className="content-stretch flex flex-col gap-[7px] items-start overflow-clip relative shrink-0 w-full" data-node-id="16:856" data-name="Field">
            <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="16:857">
              Assign house
            </Copy>
            <Region field="Field" caption="S3 · Vacant · ₹8,500 / month" className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex gap-[8px] items-center min-h-[48px] overflow-clip p-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="16:858" data-name="Input">
              <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-normal leading-[1.45] min-w-px not-italic relative text-[14px] text-[color:var(--rm-text-primary,#17211b)]" data-node-id="16:859">
                S3 · Vacant · ₹8,500 / month
              </Copy>
              <Region className="relative shrink-0 size-[18px]" data-node-id="16:2877" data-name="chevron-down">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChevronDown} />
              </Region>
            </Region>
          </Region>
          <Region caption="Account status Active" className="content-stretch flex flex-col gap-[7px] items-start overflow-clip relative shrink-0 w-full" data-node-id="16:861" data-name="Field">
            <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="16:862">
              Account status
            </Copy>
            <Region field="Field" caption="Active" className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex gap-[8px] items-center min-h-[48px] overflow-clip p-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="16:863" data-name="Input">
              <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-normal leading-[1.45] min-w-px not-italic relative text-[14px] text-[color:var(--rm-text-primary,#17211b)]" data-node-id="16:864">
                Active
              </Copy>
              <Region className="relative shrink-0 size-[18px]" data-node-id="16:2880" data-name="chevron-down">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChevronDown} />
              </Region>
            </Region>
          </Region>
          <Copy className="[word-break:break-word] font-sans font-normal leading-[1.45] not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="16:866">
            Accounts are admin-created. Send secure login instructions to the registered contact; never display a tenant password.
          </Copy>
          <Button className="bg-[var(--rm-action-primary,#16a34a)] border border-[var(--rm-surface-card,white)] border-solid content-stretch flex items-center justify-center min-h-[48px] overflow-clip px-[16px] py-[12px] relative rounded-[8px] shrink-0 w-full" label="Review tenant details" />
          <Button className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex items-center justify-center min-h-[48px] overflow-clip px-[16px] py-[12px] relative rounded-[8px] shrink-0 w-full" label="Cancel without saving" type="Secondary" />
        </Region>
      </Region>
    </Region>
  );
}
