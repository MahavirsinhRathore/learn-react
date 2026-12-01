import { useCallback, useEffect, useMemo, useState } from "react";
import { Button } from "../ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Separator } from "../ui/separator";
import {
  getCaseComplexities,
  getCases,
  getCaseStautes,
  getCaseSubTypes,
  getCaseTypes,
} from "@/lib/API";
import type { ICase } from "@/lib/types";
import {
  CaseFormSchema,
  defaultCaseFormModel,
  type CaseFormModel,
  type CaseFormModleMasterData,
  type DropDownModel,
} from "./RHF.types";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormInput } from "../formComponents/FormInput";
import { FormCombobox } from "../formComponents/FormCombobox";
import { FormSelect } from "../formComponents/FormSelect";
import FormDatePicker from "../formComponents/FormDatePicker";
import FormTextArea from "../formComponents/FormTextArea";
import FormCheckbox from "../formComponents/FormCheckbox";
import FormSwitch, { FormSwitchCard } from "../formComponents/FormSwitch";
import FormRadioGroup from "../formComponents/FormRadioGroup";

export default function RHForm() {
  const [cases, setCases] = useState<ICase[]>([]);
  const [selectedCase, setSelectedCase] = useState<ICase | null>(null);
  const [isLoadingMasterData, setIsLoadingMasterData] = useState(true);
  const [isCaseLoading, setIsCaseLoading] = useState(true);
  const [masterData, setMasterData] = useState<CaseFormModleMasterData>({
    caseTypes: [],
    caseSubTypes: [],
    caseStatues: [],
    caseComplexities: [],
  });

  const methods = useForm<CaseFormModel>({
    resolver: zodResolver(CaseFormSchema),
    defaultValues: defaultCaseFormModel,
    mode: "onTouched",
  });

  const loadMasterData =
    useCallback(async (): Promise<CaseFormModleMasterData> => {
      return {
        caseTypes: await getCaseTypes(),
        caseSubTypes: await getCaseSubTypes(),
        caseComplexities: await getCaseComplexities(),
        caseStatues: await getCaseStautes(),
      };
    }, []);

  const loadCases = useCallback(async (): Promise<ICase[]> => {
    return await getCases();
  }, []);

  const caseDropdown = useMemo(() => {
    const c = cases.map((caseitem) => ({
      label: caseitem.caseNumber,
      value: caseitem.caseId.toString(),
    }));

    return [{ label: "Select Case", value: "none" }, ...c];
  }, [cases]);

  const caseTypeDropdown: DropDownModel[] = useMemo(() => {
    return masterData.caseTypes.map((caseType) => ({
      label: caseType.name,
      value: caseType.caseTypeId.toString(),
    }));
  }, [masterData]);

  const caseSubTypeDropdown: DropDownModel[] = useMemo(() => {
    return masterData.caseSubTypes.map((caseSubType) => ({
      label: caseSubType.name,
      value: caseSubType.caseSubTypeId.toString(),
    }));
  }, [masterData]);

  const caseStatusDropdown: DropDownModel[] = useMemo(() => {
    return masterData.caseStatues.map((cs) => ({
      label: cs.name,
      value: cs.caseStatusId.toString(),
    }));
  }, [masterData]);

  const caseComplexityDropdown: DropDownModel[] = useMemo(() => {
    return masterData.caseComplexities.map((cs) => ({
      label: cs.name,
      value: cs.caseComplexityId.toString(),
    }));
  }, [masterData]);

  const notificatinItems = [
    {
      id: "1",
      label: "None",
      value: "NONE",
      description: "No Notifications will sent ",
      disabled: true,
    },
    {
      id: "2",
      label: "SMS",
      value: "SMS",
      description: "Notifications will be sent via SMS",
    },
    {
      id: "3",
      label: "Email",
      value: "EMAIL",
      description: "Notifications will be sent via Email",
    },
  ];

  useEffect(() => {
    loadMasterData()
      .then((data) => setMasterData(data))
      .finally(() => setIsLoadingMasterData(false));
    loadCases()
      .then((data) => setCases(data))
      .finally(() => setIsCaseLoading(false));
  }, [loadMasterData, loadCases]);

  const handleFormSubmit = (formData: CaseFormModel) => {
    console.log(formData);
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
              <Select
                items={caseDropdown}
                value={selectedCase?.caseId.toString() ?? "none"}
                onValueChange={(v) =>
                  setSelectedCase(
                    Number.isNaN(v)
                      ? null
                      : cases.find((c) => c.caseId == Number(v)),
                  )
                }
                disabled={isCaseLoading}
              >
                <SelectTrigger className="w-full max-w-48">
                  <SelectValue
                    placeholder={isCaseLoading ? "Loading..." : "none"}
                  />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {caseDropdown.map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>

        <FormProvider {...methods}>
          <form onSubmit={methods.handleSubmit(handleFormSubmit)} noValidate>
            <CardContent className="space-y-6 pt-6">
              {/* ROW 1: Case Number & Reference No */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormInput<CaseFormModel>
                  type="text"
                  id="caseNumber"
                  name="caseNumber"
                  label="Case Number"
                  isRequired={true}
                  placeholder="Enter case number"
                />

                <FormInput<CaseFormModel>
                  type="text"
                  id="referenceNumber"
                  name="referenceNumber"
                  label=" Reference No."
                  isRequired={false}
                  placeholder="Enter reference number"
                />
              </div>
              {/* ROW 2: Case Type &  Sub Type */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormCombobox<CaseFormModel>
                  id="caseTypeIds"
                  name="caseTypeIds"
                  emptyText="No case type found"
                  isLoading={isLoadingMasterData}
                  isRequired={true}
                  label="Case Type"
                  options={caseTypeDropdown}
                  placeHolder="Select Case Type"
                />

                <FormCombobox<CaseFormModel>
                  id="caseSubTypeIds"
                  name="caseSubTypeIds"
                  emptyText="No case sub type found"
                  isLoading={isLoadingMasterData}
                  isRequired={false}
                  label="Case Sub Type"
                  options={caseSubTypeDropdown}
                  placeHolder="Select Case SubType"
                />
              </div>
              {/* ROW 3: Case Status & Complexity */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormSelect<CaseFormModel>
                  id="caseStatusId"
                  name="caseStatusId"
                  defaultOption={{ label: "Select Case Status", value: "none" }}
                  isLoading={isLoadingMasterData}
                  isRequired={true}
                  label="Case Status"
                  options={caseStatusDropdown}
                />

                <FormSelect<CaseFormModel>
                  id="caseComplexityId"
                  name="caseComplexityId"
                  defaultOption={{
                    label: "Select Case Complexity",
                    value: "0",
                  }}
                  isLoading={isLoadingMasterData}
                  isRequired={false}
                  label="Case Complexity"
                  options={caseComplexityDropdown}
                />
              </div>
              {/* ROW 4: Submitted and Closed date */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormDatePicker<CaseFormModel>
                  id="submittedDate"
                  name="submittedDate"
                  isRequired={true}
                  label="Submitted Date"
                  placeHolder="Select date"
                  dateFormat="yyyy-MM-dd"
                />

                <FormDatePicker<CaseFormModel>
                  id="closedDate"
                  name="closedDate"
                  label="Closed Date"
                  placeHolder="Select date"
                  dateFormat="yyyy-MM-dd"
                />
              </div>
              {/* ROW 6: Case and Bail Amount */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormInput<CaseFormModel>
                  id="caseAmount"
                  name="caseAmount"
                  isRequired={true}
                  label="Case Amount"
                  placeholder="Enter case amount"
                  type="number"
                  step={1}
                />

                <FormInput<CaseFormModel>
                  id="bailAmount"
                  name="bailAmount"
                  label="Bail Amount"
                  placeholder="Enter bail amount"
                  type="number"
                />
              </div>

              {/* ROW 7: Case and Amount note */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormTextArea<CaseFormModel>
                  id="caseNote"
                  name="caseNote"
                  required={true}
                  label="Case Note"
                  placeholder="Enter a note"
                />

                <FormTextArea<CaseFormModel>
                  id="caseAmountNote"
                  name="caseAmountNote"
                  label="Case Amount Note"
                  placeholder="Enter note for case amount"
                />
              </div>

              {/* ROW 8: Checkboxes */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormCheckbox<CaseFormModel>
                  id="isAGNamed"
                  name="isAGNamed"
                  required={true}
                  label="Is AG Named"
                />

                <FormCheckbox<CaseFormModel>
                  id="preliminaryActivity"
                  name="preliminaryActivity"
                  label="Preliminary Activty"
                />
              </div>

              {/* ROW 8: Switch */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormSwitch<CaseFormModel>
                  id="hasAdditionalDetails"
                  name="hasAdditionalDetails"
                  required={true}
                  label="Has additional details"
                  description="Enable supplementary schedules, filings, and audit tracking."
                />

                <FormSwitchCard<CaseFormModel>
                  id="hasAdditionalDetails"
                  name="hasAdditionalDetails"
                  required={true}
                  disabled={true}
                  label="Has additional details"
                  description="Enable supplementary schedules, filings, and audit tracking."
                />
              </div>

              {/* ROW 8: Radio */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormRadioGroup<CaseFormModel>
                  id="notificationModeId"
                  name="notificationModeId"
                  label="Notification Mode"
                  description="Select the mode you want to get notified"
                  items={notificatinItems}
                />

                <FormRadioGroup<CaseFormModel>
                  id="notificationModeId"
                  name="notificationModeId"
                  label="Notification Mode"
                  description="Select the mode you want to get notified"
                  items={notificatinItems}
                  itemStyle="card"
                />
              </div>
            </CardContent>

            <Separator className="my-2" />

            {/* Card Footer: Submit & Reset Buttons */}
            <CardFooter className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                className="w-full sm:w-auto"
              >
                Reset Form
              </Button>
              <Button type="submit" className="w-full sm:w-auto">
                Submit Case
              </Button>
            </CardFooter>
          </form>
        </FormProvider>
      </Card>
    </div>
  );
}
