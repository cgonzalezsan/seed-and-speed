import { useState, useCallback } from "react";
import { FormattedMessage } from "react-intl";
import _ from "lodash";
import { useForm as useFormspreeForm } from "@formspree/react";
import {
  useForm as useReactHookForm,
  SubmitHandler,
  SubmitErrorHandler,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { FormLinkSlice, FormDocument, FormElementSlice } from ".slicemachine/prismicio";
import { withConfigure } from "hyam-core/utils/withConfigure";
import { styles as moduleStyles, HyamPrismicSliceFormLinkStyles } from "./styles";
import { HyamPrismicSliceFormElement, HyamPrismicButton } from "hyam-prismic/components";
import { useFormSchemas } from "hyam-prismic/utils/forms";
import formspreeJson from "root/formspree.json";

/**
 * Validates Prismic's FormDocument against formspree.json file
 * @returns string describing errors or false if no error found
 */
const validateFormspreeJson = (form: FormDocument) => {
  const formsJson = formspreeJson?.forms as any;
  const currentFormJson = formsJson?.[form.uid] || {};
  const currentFormJsonFields = currentFormJson?.fields || {};
  const errors = [];

  if (_.isEmpty(currentFormJson)) {
    errors.push("formspree.json - form uid not found");
  }
  if (_.isEmpty(currentFormJsonFields)) {
    errors.push("formspree.json - form fields are empty");
  }

  _.each(form.data.slices, (slice) => {
    const element_id = slice.primary.element_id;
    if (!element_id) {
      errors.push(
        "formspree.json - element_id is empty: " + slice.primary?.element_label,
      );
      return;
    }

    if (_.isEmpty(currentFormJsonFields?.[element_id])) {
      errors.push("formspree.json - element_id is invalid: " + element_id);
    }
  });

  if (errors.length > 0) return errors;

  return false;
};

export type HyamPrismicSliceFormLinkProps = {
  slice: FormLinkSlice;
  styles?: Partial<HyamPrismicSliceFormLinkStyles>;
  stylesReplace?: Partial<HyamPrismicSliceFormLinkStyles>;
};

const _HyamPrismicSliceFormLink = (props: HyamPrismicSliceFormLinkProps) => {
  const styles = props.styles as HyamPrismicSliceFormLinkStyles;

  const { slice } = props;
  const form_document = slice?.primary?.form_document as any as FormDocument;
  const slices = form_document?.data?.slices;
  const [prismicDataErrors, _setPrismicDataErrors] = useState([] as string[]);

  /**
   * Add errors to prismicDataErrors. Ignores adding if errors already exist.
   */
  const addPrismicDataErrors = useCallback(
    (addErrors: string[]) => {
      const combinedErrors = _.sortBy(_.uniq([...prismicDataErrors, ...addErrors]));

      // no need to update, errors have not changed
      if (_.isEqual(combinedErrors, prismicDataErrors)) return;

      _setPrismicDataErrors(combinedErrors);
    },
    [prismicDataErrors],
  );

  const formspreeJsonErrors = validateFormspreeJson(form_document);
  if (formspreeJsonErrors) addPrismicDataErrors(formspreeJsonErrors);

  const formSchemas = useFormSchemas();

  /**
   * Get slice element_id and set error if null or undefined
   */
  const getSliceElementId = (slice: FormElementSlice) => {
    const element_id = slice?.primary?.element_id;
    if (!element_id) {
      addPrismicDataErrors(["Missing element_id " + slice?.primary?.element_label]);
    }

    return element_id || "";
  };

  /**
   * Get schemas based on FormElement slices variations
   */
  const getSchemaFromSlices = () => {
    const schema: Record<string, z.ZodString | z.ZodBoolean> = {};

    _.each(slices, (s) => {
      const element_id = getSliceElementId(s);
      schema[element_id] = formSchemas[s.variation];
    });

    return schema;
  };

  const validationSchema = z.object(getSchemaFromSlices());
  type ValidationSchema = z.infer<typeof validationSchema>;

  const {
    register,
    handleSubmit: hookFormHandleSubmit,
    formState: { errors },
  } = useReactHookForm<ValidationSchema>({
    resolver: zodResolver(validationSchema),
  });

  const [formspreeState, formspreeHandleSubmit] = useFormspreeForm(form_document.uid);

  const hookFormOnSubmit: SubmitHandler<ValidationSchema> = (data) => {
    console.log("___ onSumbit", data);
    formspreeHandleSubmit(data);
  };
  const hookFormOnError: SubmitErrorHandler<ValidationSchema> = (data) => {
    console.log("___ onError", data);
  };

  if (_.isEmpty(slices)) return <div>HyamPrismicSliceFormLink: Missing data</div>;
  if (prismicDataErrors.length > 0)
    return (
      <pre>
        HyamPrismicSliceFormLink - Prismic data errors found:
        <br />
        {JSON.stringify(prismicDataErrors, null, 2)}
      </pre>
    );

  if (formspreeState.succeeded) return <div>Formspree submission succeeded</div>;

  return (
    <div className={styles.container}>
      <form
        className={styles.form_container}
        onSubmit={hookFormHandleSubmit(hookFormOnSubmit, hookFormOnError)}
      >
        {_.map(slices, (slice, key) => {
          const element_id = getSliceElementId(slice);

          return (
            <HyamPrismicSliceFormElement
              key={key}
              slice={slice}
              register={register(element_id)}
              error={errors[element_id]}
            />
          );
        })}
        <HyamPrismicButton buttonType="submit">
          <FormattedMessage id="form_button_submit" />
        </HyamPrismicButton>
      </form>
    </div>
  );
};

export const HyamPrismicSliceFormLink = withConfigure<
  HyamPrismicSliceFormLinkProps,
  HyamPrismicSliceFormLinkStyles
>({
  componentName: "HyamPrismicSliceFormLink",
  Component: _HyamPrismicSliceFormLink,
  moduleStyles,
});
