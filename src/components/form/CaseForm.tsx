import * as React from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Combobox,
  ComboboxChips,
  ComboboxChip,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxList,
  ComboboxItem,
  ComboboxEmpty,
  useComboboxAnchor,
} from "@/components/ui/combobox";
import { Field, FieldLabel, FieldError } from "@/components/ui/field";
import { Separator } from "@/components/ui/separator";

// Predefined static case list
const PREDEFINED_CASES = [
  {
    id: "case-001",
    label: "CAS-2026-001 - State v. John Doe (Criminal)",
    data: {
      caseNumber: "CAS-2026-001",
      referenceNo: "REF-9921",
      caseType: ["Criminal", "Federal"],
      caseSubType: ["Felony"],
      caseStatus: "open",
      caseComplexity: "high",
      submittedDate: "2026-01-15",
      closedDate: "",
      commencementDate: "2026-01-20T09:30",
      dispositionDate: "",
      caseAmount: 50000,
      bailAmount: 15000,
      caseNote:
        "Initial indictment filed regarding interstate commerce violations.",
      caseAmountNote: "Calculated based on estimated damage assessments.",
      isAgNamed: true,
      preliminaryActivity: true,
      hasAdditionalDetail: true,
      notifyNoUpdate: "email" as const,
    },
  },
  {
    id: "case-002",
    label: "CAS-2026-002 - Acme Corp v. Global Logistics (Commercial)",
    data: {
      caseNumber: "CAS-2026-002",
      referenceNo: "REF-4412",
      caseType: ["Civil", "Commercial"],
      caseSubType: ["Contract Breach"],
      caseStatus: "pending",
      caseComplexity: "medium",
      submittedDate: "2026-02-10",
      closedDate: "",
      commencementDate: "2026-03-01T14:00",
      dispositionDate: "",
      caseAmount: 1250000,
      bailAmount: undefined,
      caseNote:
        "Contract dispute over supply chain delivery delays and damages.",
      caseAmountNote: "Direct damages claimed plus liquidated penalty clauses.",
      isAgNamed: false,
      preliminaryActivity: true,
      hasAdditionalDetail: false,
      notifyNoUpdate: "sms" as const,
    },
  },
  {
    id: "case-003",
    label: "CAS-2026-003 - Environmental Protection Review (Regulatory)",
    data: {
      caseNumber: "CAS-2026-003",
      referenceNo: "REF-1088",
      caseType: ["Administrative"],
      caseSubType: ["Regulatory Compliance"],
      caseStatus: "closed",
      caseComplexity: "low",
      submittedDate: "2025-11-05",
      closedDate: "2026-01-10",
      commencementDate: "2025-11-20T10:00",
      dispositionDate: "2026-01-10T16:00",
      caseAmount: 35000,
      bailAmount: undefined,
      caseNote: "Compliance review completed with consent decree.",
      caseAmountNote: "Administrative fine assessed and confirmed paid.",
      isAgNamed: true,
      preliminaryActivity: false,
      hasAdditionalDetail: true,
      notifyNoUpdate: "none" as const,
    },
  },
];

// Multiselect combobox options
const CASE_TYPES = [
  "Civil",
  "Criminal",
  "Commercial",
  "Family",
  "Administrative",
  "Constitutional",
  "Federal",
  "Appellate",
];

const CASE_SUB_TYPES = [
  "Contract Breach",
  "Felony",
  "Misdemeanor",
  "Arbitration",
  "Intellectual Property",
  "Regulatory Compliance",
  "Tort",
  "Probate",
];

// Zod Validation Schema
const caseFormSchema = z.object({
  caseNumber: z.string().min(1, "Case number is required"),
  referenceNo: z.string().optional(),
  caseType: z.array(z.string()).min(1, "At least one case type is required"),
  caseSubType: z.array(z.string()).optional(),
  caseStatus: z.string().min(1, "Case status is required"),
  caseComplexity: z.string().optional(),
  submittedDate: z.string().min(1, "Submitted date is required"),
  closedDate: z.string().optional(),
  commencementDate: z.string().min(1, "Commencement date and time is required"),
  dispositionDate: z.string().optional(),
  caseAmount: z
    .number({ message: "Case amount is required" })
    .min(0, "Amount must be greater than or equal to 0"),
  bailAmount: z.number({ message: "Must be a valid number" }).optional(),
  caseNote: z.string().min(1, "Case note is required"),
  caseAmountNote: z.string().optional(),
  isAgNamed: z.boolean().refine((val) => val === true, {
    message: "Is Ag Named checkbox is required",
  }),
  preliminaryActivity: z.boolean().optional(),
  hasAdditionalDetail: z.boolean(),
  notifyNoUpdate: z.enum(["email", "sms", "none"]),
});

type CaseFormValues = z.infer<typeof caseFormSchema>;

const defaultFormValues: CaseFormValues = {
  caseNumber: "",
  referenceNo: "",
  caseType: [],
  caseSubType: [],
  caseStatus: "",
  caseComplexity: "",
  submittedDate: "",
  closedDate: "",
  commencementDate: "",
  dispositionDate: "",
  caseAmount: undefined as unknown as number,
  bailAmount: undefined,
  caseNote: "",
  caseAmountNote: "",
  isAgNamed: false,
  preliminaryActivity: false,
  hasAdditionalDetail: false,
  notifyNoUpdate: "none",
};

export default function CaseForm() {
  const [selectedCaseId, setSelectedCaseId] = React.useState<string>("");
  const [submittedData, setSubmittedData] =
    React.useState<CaseFormValues | null>(null);

  // Anchors for base-ui Combobox popups
  const caseTypeAnchorRef = useComboboxAnchor();
  const caseSubTypeAnchorRef = useComboboxAnchor();

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<CaseFormValues>({
    resolver: zodResolver(caseFormSchema),
    defaultValues: defaultFormValues,
  });

  // Handle case prefill from static list
  const handleCaseSelect = (caseId: string | null) => {
    if (!caseId) return;
    setSelectedCaseId(caseId);
    const targetCase = PREDEFINED_CASES.find((c) => c.id === caseId);
    if (targetCase) {
      reset({
        ...targetCase.data,
        caseSubType: targetCase.data.caseSubType || [],
        closedDate: targetCase.data.closedDate || "",
        dispositionDate: targetCase.data.dispositionDate || "",
        caseComplexity: targetCase.data.caseComplexity || "",
        caseAmountNote: targetCase.data.caseAmountNote || "",
        referenceNo: targetCase.data.referenceNo || "",
      });
    }
  };

  const handleResetForm = () => {
    setSelectedCaseId("");
    setSubmittedData(null);
    reset(defaultFormValues);
  };

  const onSubmit = (data: CaseFormValues) => {
    setSubmittedData(data);
  };

  return (
    <div className="mx-auto max-w-5xl p-4 sm:p-6 lg:p-8">
      <Card className="shadow-lg border-muted">
        <CardHeader className="space-y-4 pb-6 border-b">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="space-y-1">
              <CardTitle className="text-2xl font-bold tracking-tight text-foreground">
                Case Management Form
              </CardTitle>
              <CardDescription className="text-sm text-muted-foreground">
                Manage court proceedings, case details, legal schedules, and
                associated notes.
              </CardDescription>
            </div>

            {/* Static list dropdown */}
            <div className="w-full sm:w-72">
              <Field orientation="vertical">
                <FieldLabel className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Quick Select Case
                </FieldLabel>
                <Select
                  value={selectedCaseId}
                  onValueChange={(val: string | null) => handleCaseSelect(val)}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Choose a saved case..." />
                  </SelectTrigger>
                  <SelectContent>
                    {PREDEFINED_CASES.map((item) => (
                      <SelectItem key={item.id} value={item.id}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
            </div>
          </div>
        </CardHeader>

        <form onSubmit={handleSubmit(onSubmit)}>
          <CardContent className="space-y-6 pt-6">
            {/* ROW 1: Case Number & Reference No */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Field orientation="vertical">
                <FieldLabel
                  htmlFor="caseNumber"
                  className="font-medium text-sm"
                >
                  Case Number <span className="text-destructive">*</span>
                </FieldLabel>
                <Input
                  id="caseNumber"
                  placeholder="e.g. CAS-2026-9021"
                  aria-invalid={!!errors.caseNumber}
                  {...register("caseNumber")}
                />
                <FieldError errors={[errors.caseNumber]} />
              </Field>

              <Field orientation="vertical">
                <FieldLabel
                  htmlFor="referenceNo"
                  className="font-medium text-sm"
                >
                  Reference No{" "}
                  <span className="text-muted-foreground font-normal">
                    (Optional)
                  </span>
                </FieldLabel>
                <Input
                  id="referenceNo"
                  placeholder="e.g. REF-0038"
                  aria-invalid={!!errors.referenceNo}
                  {...register("referenceNo")}
                />
                <FieldError errors={[errors.referenceNo]} />
              </Field>
            </div>

            {/* ROW 2: Case Type & Case Sub Type (Multiselect Combobox with chips) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Case Type - Required */}
              <Controller
                name="caseType"
                control={control}
                render={({ field }) => (
                  <Field orientation="vertical">
                    <FieldLabel className="font-medium text-sm">
                      Case Type <span className="text-destructive">*</span>
                    </FieldLabel>
                    <Combobox
                      multiple
                      value={field.value || []}
                      onValueChange={(val: string[]) => field.onChange(val)}
                    >
                      <ComboboxChips
                        ref={caseTypeAnchorRef}
                        className="min-h-10 cursor-text"
                      >
                        {(field.value || []).map((typeVal) => (
                          <ComboboxChip key={typeVal}>{typeVal}</ComboboxChip>
                        ))}
                        <ComboboxChipsInput
                          placeholder={
                            field.value?.length ? "" : "Select case types..."
                          }
                        />
                      </ComboboxChips>

                      <ComboboxContent anchor={caseTypeAnchorRef}>
                        <ComboboxList>
                          {CASE_TYPES.map((type) => (
                            <ComboboxItem key={type} value={type}>
                              {type}
                            </ComboboxItem>
                          ))}
                          <ComboboxEmpty>No case types found.</ComboboxEmpty>
                        </ComboboxList>
                      </ComboboxContent>
                    </Combobox>
                    <FieldError errors={[errors.caseType]} />
                  </Field>
                )}
              />

              {/* Case Sub Type - Optional */}
              <Controller
                name="caseSubType"
                control={control}
                render={({ field }) => (
                  <Field orientation="vertical">
                    <FieldLabel className="font-medium text-sm">
                      Case Sub Type{" "}
                      <span className="text-muted-foreground font-normal">
                        (Optional)
                      </span>
                    </FieldLabel>
                    <Combobox
                      multiple
                      value={field.value || []}
                      onValueChange={(val: string[]) => field.onChange(val)}
                    >
                      <ComboboxChips
                        ref={caseSubTypeAnchorRef}
                        className="min-h-10 cursor-text"
                      >
                        {(field.value || []).map((subTypeVal) => (
                          <ComboboxChip key={subTypeVal}>
                            {subTypeVal}
                          </ComboboxChip>
                        ))}
                        <ComboboxChipsInput
                          placeholder={
                            field.value?.length ? "" : "Select sub types..."
                          }
                        />
                      </ComboboxChips>

                      <ComboboxContent anchor={caseSubTypeAnchorRef}>
                        <ComboboxList>
                          {CASE_SUB_TYPES.map((subType) => (
                            <ComboboxItem key={subType} value={subType}>
                              {subType}
                            </ComboboxItem>
                          ))}
                          <ComboboxEmpty>No sub types found.</ComboboxEmpty>
                        </ComboboxList>
                      </ComboboxContent>
                    </Combobox>
                    <FieldError errors={[errors.caseSubType]} />
                  </Field>
                )}
              />
            </div>

            {/* ROW 3: Case Status & Case Complexity (Dropdowns) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Case Status - Required */}
              <Controller
                name="caseStatus"
                control={control}
                render={({ field }) => (
                  <Field orientation="vertical">
                    <FieldLabel className="font-medium text-sm">
                      Case Status <span className="text-destructive">*</span>
                    </FieldLabel>
                    <Select
                      value={field.value || ""}
                      onValueChange={(val: string | null) =>
                        field.onChange(val || "")
                      }
                    >
                      <SelectTrigger
                        className="w-full"
                        aria-invalid={!!errors.caseStatus}
                      >
                        <SelectValue placeholder="Select case status..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="open">Open</SelectItem>
                        <SelectItem value="pending">Pending Review</SelectItem>
                        <SelectItem value="in_trial">In Trial</SelectItem>
                        <SelectItem value="stayed">Stayed</SelectItem>
                        <SelectItem value="closed">Closed</SelectItem>
                      </SelectContent>
                    </Select>
                    <FieldError errors={[errors.caseStatus]} />
                  </Field>
                )}
              />

              {/* Case Complexity - Optional */}
              <Controller
                name="caseComplexity"
                control={control}
                render={({ field }) => (
                  <Field orientation="vertical">
                    <FieldLabel className="font-medium text-sm">
                      Case Complexity{" "}
                      <span className="text-muted-foreground font-normal">
                        (Optional)
                      </span>
                    </FieldLabel>
                    <Select
                      value={field.value || ""}
                      onValueChange={(val: string | null) =>
                        field.onChange(val || "")
                      }
                    >
                      <SelectTrigger
                        className="w-full"
                        aria-invalid={!!errors.caseComplexity}
                      >
                        <SelectValue placeholder="Select complexity..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Low</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                        <SelectItem value="extreme">Extreme</SelectItem>
                      </SelectContent>
                    </Select>
                    <FieldError errors={[errors.caseComplexity]} />
                  </Field>
                )}
              />
            </div>

            {/* ROW 4: Submitted Date & Closed Date */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Field orientation="vertical">
                <FieldLabel
                  htmlFor="submittedDate"
                  className="font-medium text-sm"
                >
                  Submitted Date <span className="text-destructive">*</span>
                </FieldLabel>
                <Input
                  id="submittedDate"
                  type="date"
                  aria-invalid={!!errors.submittedDate}
                  {...register("submittedDate")}
                />
                <FieldError errors={[errors.submittedDate]} />
              </Field>

              <Field orientation="vertical">
                <FieldLabel
                  htmlFor="closedDate"
                  className="font-medium text-sm"
                >
                  Closed Date{" "}
                  <span className="text-muted-foreground font-normal">
                    (Optional)
                  </span>
                </FieldLabel>
                <Input
                  id="closedDate"
                  type="date"
                  aria-invalid={!!errors.closedDate}
                  {...register("closedDate")}
                />
                <FieldError errors={[errors.closedDate]} />
              </Field>
            </div>

            {/* ROW 5: Commencement Date & Disposition Date (Date and Time) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Field orientation="vertical">
                <FieldLabel
                  htmlFor="commencementDate"
                  className="font-medium text-sm"
                >
                  Commencement Date & Time{" "}
                  <span className="text-destructive">*</span>
                </FieldLabel>
                <Input
                  id="commencementDate"
                  type="datetime-local"
                  aria-invalid={!!errors.commencementDate}
                  {...register("commencementDate")}
                />
                <FieldError errors={[errors.commencementDate]} />
              </Field>

              <Field orientation="vertical">
                <FieldLabel
                  htmlFor="dispositionDate"
                  className="font-medium text-sm"
                >
                  Disposition Date & Time{" "}
                  <span className="text-muted-foreground font-normal">
                    (Optional)
                  </span>
                </FieldLabel>
                <Input
                  id="dispositionDate"
                  type="datetime-local"
                  aria-invalid={!!errors.dispositionDate}
                  {...register("dispositionDate")}
                />
                <FieldError errors={[errors.dispositionDate]} />
              </Field>
            </div>

            {/* ROW 6: Case Amount & Bail Amount (Number) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Field orientation="vertical">
                <FieldLabel
                  htmlFor="caseAmount"
                  className="font-medium text-sm"
                >
                  Case Amount ($) <span className="text-destructive">*</span>
                </FieldLabel>
                <Input
                  id="caseAmount"
                  type="number"
                  step="0.01"
                  placeholder="0.00"
                  aria-invalid={!!errors.caseAmount}
                  {...register("caseAmount", { valueAsNumber: true })}
                />
                <FieldError errors={[errors.caseAmount]} />
              </Field>

              <Field orientation="vertical">
                <FieldLabel
                  htmlFor="bailAmount"
                  className="font-medium text-sm"
                >
                  Bail Amount ($){" "}
                  <span className="text-muted-foreground font-normal">
                    (Optional)
                  </span>
                </FieldLabel>
                <Input
                  id="bailAmount"
                  type="number"
                  step="0.01"
                  placeholder="0.00"
                  aria-invalid={!!errors.bailAmount}
                  {...register("bailAmount", {
                    setValueAs: (v) =>
                      v === "" || Number.isNaN(v) ? undefined : Number(v),
                  })}
                />
                <FieldError errors={[errors.bailAmount]} />
              </Field>
            </div>

            {/* ROW 7: Case Note & Case Amount Note (Textarea) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Field orientation="vertical">
                <FieldLabel htmlFor="caseNote" className="font-medium text-sm">
                  Case Note <span className="text-destructive">*</span>
                </FieldLabel>
                <Textarea
                  id="caseNote"
                  rows={3}
                  placeholder="Provide comprehensive details about the case..."
                  aria-invalid={!!errors.caseNote}
                  {...register("caseNote")}
                />
                <FieldError errors={[errors.caseNote]} />
              </Field>

              <Field orientation="vertical">
                <FieldLabel
                  htmlFor="caseAmountNote"
                  className="font-medium text-sm"
                >
                  Case Amount Note{" "}
                  <span className="text-muted-foreground font-normal">
                    (Optional)
                  </span>
                </FieldLabel>
                <Textarea
                  id="caseAmountNote"
                  rows={3}
                  placeholder="Notes regarding damages, fee computations, or settlements..."
                  aria-invalid={!!errors.caseAmountNote}
                  {...register("caseAmountNote")}
                />
                <FieldError errors={[errors.caseAmountNote]} />
              </Field>
            </div>

            {/* ROW 8: Is AG Named & Preliminary Activity (Checkboxes) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Controller
                name="isAgNamed"
                control={control}
                render={({ field }) => (
                  <Field
                    orientation="horizontal"
                    className="rounded-lg border p-4 shadow-2xs items-start"
                  >
                    <Checkbox
                      id="isAgNamed"
                      checked={field.value}
                      onCheckedChange={(checked: boolean) =>
                        field.onChange(checked === true)
                      }
                      aria-invalid={!!errors.isAgNamed}
                      className="mt-0.5"
                    />
                    <div className="space-y-1 leading-none">
                      <FieldLabel
                        htmlFor="isAgNamed"
                        className="font-medium text-sm cursor-pointer"
                      >
                        Is AG Named <span className="text-destructive">*</span>
                      </FieldLabel>
                      <p className="text-xs text-muted-foreground">
                        Indicate if the Attorney General is an explicitly named
                        party in this action.
                      </p>
                      <FieldError errors={[errors.isAgNamed]} />
                    </div>
                  </Field>
                )}
              />

              <Controller
                name="preliminaryActivity"
                control={control}
                render={({ field }) => (
                  <Field
                    orientation="horizontal"
                    className="rounded-lg border p-4 shadow-2xs items-start"
                  >
                    <Checkbox
                      id="preliminaryActivity"
                      checked={field.value}
                      onCheckedChange={(checked: boolean) =>
                        field.onChange(checked === true)
                      }
                      className="mt-0.5"
                    />
                    <div className="space-y-1 leading-none">
                      <FieldLabel
                        htmlFor="preliminaryActivity"
                        className="font-medium text-sm cursor-pointer"
                      >
                        Preliminary Activity{" "}
                        <span className="text-muted-foreground font-normal">
                          (Optional)
                        </span>
                      </FieldLabel>
                      <p className="text-xs text-muted-foreground">
                        Mark if preliminary inquiry or pre-hearing conference
                        has occurred.
                      </p>
                    </div>
                  </Field>
                )}
              />
            </div>

            {/* ROW 9: Has Additional Detail & Notify No Update */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
              {/* Has Additional Detail - Switch */}
              <Controller
                name="hasAdditionalDetail"
                control={control}
                render={({ field }) => (
                  <Field
                    orientation="horizontal"
                    className="rounded-lg border p-4 shadow-2xs items-center justify-between"
                  >
                    <div className="space-y-0.5">
                      <FieldLabel
                        htmlFor="hasAdditionalDetail"
                        className="font-medium text-sm cursor-pointer"
                      >
                        Has Additional Detail
                      </FieldLabel>
                      <p className="text-xs text-muted-foreground">
                        Enable supplementary schedules, filings, and audit
                        tracking.
                      </p>
                    </div>
                    <Switch
                      id="hasAdditionalDetail"
                      checked={field.value}
                      onCheckedChange={(checked: boolean) =>
                        field.onChange(checked)
                      }
                    />
                  </Field>
                )}
              />

              {/* Notify No Update - Radio Group (email, sms, none) */}
              <Controller
                name="notifyNoUpdate"
                control={control}
                render={({ field }) => (
                  <Field
                    orientation="vertical"
                    className="rounded-lg border p-4 shadow-2xs space-y-2"
                  >
                    <FieldLabel className="font-medium text-sm">
                      Notify When No Update
                    </FieldLabel>
                    <RadioGroup
                      value={field.value}
                      onValueChange={(val: string) =>
                        field.onChange(val as "email" | "sms" | "none")
                      }
                      className="flex flex-row items-center gap-6 pt-1"
                    >
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="email" id="notify-email" />
                        <FieldLabel
                          htmlFor="notify-email"
                          className="text-sm font-normal cursor-pointer"
                        >
                          Email
                        </FieldLabel>
                      </div>
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="sms" id="notify-sms" />
                        <FieldLabel
                          htmlFor="notify-sms"
                          className="text-sm font-normal cursor-pointer"
                        >
                          SMS
                        </FieldLabel>
                      </div>
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="none" id="notify-none" />
                        <FieldLabel
                          htmlFor="notify-none"
                          className="text-sm font-normal cursor-pointer"
                        >
                          None
                        </FieldLabel>
                      </div>
                    </RadioGroup>
                    <FieldError errors={[errors.notifyNoUpdate]} />
                  </Field>
                )}
              />
            </div>
          </CardContent>

          <Separator className="my-2" />

          {/* Card Footer: Submit & Reset Buttons */}
          <CardFooter className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={handleResetForm}
              className="w-full sm:w-auto"
            >
              Reset Form
            </Button>
            <Button type="submit" className="w-full sm:w-auto">
              Submit Case
            </Button>
          </CardFooter>
        </form>
      </Card>

      {/* Submitted Form Payload Preview for Demonstration */}
      {submittedData && (
        <Card className="mt-8 border-green-200 bg-green-50/30 dark:border-green-900/40 dark:bg-green-950/20">
          <CardHeader>
            <CardTitle className="text-lg text-green-700 dark:text-green-400">
              Submitted Case Data
            </CardTitle>
            <CardDescription>
              Form validation succeeded. Form payload submitted:
            </CardDescription>
          </CardHeader>
          <CardContent>
            <pre className="p-4 rounded-md bg-muted/80 text-xs overflow-x-auto font-mono">
              {JSON.stringify(submittedData, null, 2)}
            </pre>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
