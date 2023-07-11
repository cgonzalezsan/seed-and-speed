import _ from "lodash";
import { useIntl, FormattedMessage } from "react-intl";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";
import {
  useForm as useReactHookForm,
  SubmitHandler,
  SubmitErrorHandler,
} from "react-hook-form";
import { useForm as useFormspreeForm } from "@formspree/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { PrismicNextImage } from "@prismicio/next";
import { ContactSlice } from ".slicemachine/prismicio";
import {
  constants,
  styles as moduleStyles,
  HyamPrismicSliceContactStyles,
} from "./styles";
import {
  HyamPrismicHeadlines,
  HyamPrismicButton,
  HyamPrismicInput,
  HyamPrismicTextArea,
  HyamPrismicRichText,
  HyamPrismicLink,
} from "hyam-prismic/components";
import { useFormSchemas } from "hyam-prismic/utils/forms";
import { withConfigure } from "hyam-core/utils/withConfigure";

export type HyamPrismicSliceContactProps = {
  slice: ContactSlice;
  styles?: Partial<HyamPrismicSliceContactStyles>;
  stylesReplace?: Partial<HyamPrismicSliceContactStyles>;
};

const SliceContactForm = (props: HyamPrismicSliceContactProps) => {
  const primary = props.slice.primary;
  const styles = props.styles as HyamPrismicSliceContactStyles;

  const { formatMessage } = useIntl();
  const { executeRecaptcha } = useGoogleReCaptcha();

  const formSchemas = useFormSchemas();
  const validationSchema = z.object({
    name: formSchemas.textInput.optional(),
    subject: formSchemas.textInput,
    message: formSchemas.textInput,
    email: formSchemas.email,
    phone: formSchemas.textInput,
    company: formSchemas.textInput,
  });
  type ValidationSchema = z.infer<typeof validationSchema>;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useReactHookForm<ValidationSchema>({
    resolver: zodResolver(validationSchema),
  });

  const [formspreeState, formspreeHandleSubmit] = useFormspreeForm("contact", {
    data: { "g-recaptcha-response": executeRecaptcha },
  });

  const hookFormOnSubmit: SubmitHandler<ValidationSchema> = async (data) => {
    console.log("___ hookFormOnSubmit", data);
    formspreeHandleSubmit({ ...data, subject: "Contact - " + data.subject });
  };
  const hookFormOnError: SubmitErrorHandler<ValidationSchema> = (data) => {
    console.log("___ hookFormOnError", data);
  };

  if (!_.isEmpty(formspreeState.errors))
    console.log("___ formspree errors", formspreeState.errors);

  return (
    <form
      className={styles.form_container}
      onSubmit={handleSubmit(hookFormOnSubmit, hookFormOnError)}
    >
      <HyamPrismicInput
        register={register("name")}
        error={errors.name}
        label={formatMessage({ id: "form_full_name_label" })}
        placeholder={formatMessage({ id: "form_full_name_placeholder" })}
        styles={{ container: styles.input_container }}
      />
      <HyamPrismicInput
        register={register("email")}
        error={errors.email}
        label={formatMessage({ id: "form_email_label" })}
        placeholder={formatMessage({ id: "form_email_placeholder" })}
        styles={{ container: styles.input_container }}
      />
      <HyamPrismicInput
        register={register("phone")}
        error={errors.phone}
        label={formatMessage({ id: "form_get_a_quote_phone_number_label" })}
        placeholder={formatMessage({ id: "form_get_a_quote_phone_number_placeholder" })}
        styles={{ container: styles.input_container }}
      />
      <HyamPrismicInput
        register={register("company")}
        error={errors.company}
        label={formatMessage({ id: "form_company_name_label" })}
        placeholder={formatMessage({
          id: "form_company_name_placeholder",
        })}
        styles={{ container: styles.input_container }}
      />
      <HyamPrismicInput
        register={register("subject")}
        error={errors.subject}
        label={formatMessage({ id: "form_subject_label" })}
        placeholder={formatMessage({ id: "form_subject_placeholder" })}
        styles={{ container: styles.input_container }}
      />
      <HyamPrismicTextArea
        register={register("message")}
        error={errors.message}
        label={formatMessage({ id: "form_message_label" })}
        placeholder={formatMessage({ id: "form_message_placeholder" })}
        styles={{ container: styles.input_container }}
      />
      <p className={styles.legal_disclaimer_container}>
        <span className={styles.legal_disclaimer}>
          <FormattedMessage id="form_legal_disclaimer" />
        </span>
        <span
          className="recaptcha_disclaimer"
          dangerouslySetInnerHTML={{
            __html: formatMessage({ id: "form_recaptcha_disclaimer" }),
          }}
        />
      </p>
      {!_.isEmpty(formspreeState.errors) && (
        <p className={styles.server_error_message}>
          <FormattedMessage id="form_server_error" />
        </p>
      )}

      <HyamPrismicButton buttonType="submit">{primary.button_label}</HyamPrismicButton>
      {formspreeState.succeeded && (
        <div className={styles.success_overlay}>
          <h3 className={styles.success_headline}>
            <FormattedMessage id="form_submit_success_headline" />
          </h3>
          <h5 className={styles.success_subheadline}>
            <FormattedMessage id="form_submit_success_subheadline" />
          </h5>
        </div>
      )}
    </form>
  );
};

const SliceContactItems = (props: HyamPrismicSliceContactProps) => {
  const items = props?.slice?.items;
  if (_.isEmpty(items)) return null;

  const styles = props.styles as HyamPrismicSliceContactStyles;

  return (
    <div className={styles.items_container}>
      {_.map(items, (item, key) => {
        return (
          <HyamPrismicLink field={item.link} key={key} className={styles.item_container}>
            <PrismicNextImage
              className={styles.icon}
              width={constants.icon_width}
              height={constants.icon_width}
              field={item.icon}
            />
            <HyamPrismicRichText styles={{ all: styles.item_title }} field={item.title} />
            <HyamPrismicRichText
              styles={{ all: styles.item_description }}
              field={item.description}
            />
          </HyamPrismicLink>
        );
      })}
    </div>
  );
};

const SliceContactImage = (props: HyamPrismicSliceContactProps) => {
  if (!props?.slice?.primary?.image?.url) return null;

  const primary = props.slice.primary;
  const styles = props.styles as HyamPrismicSliceContactStyles;

  const image_aspect_ratio = primary.image_aspect_ratio || "16:9";
  const styles_image = {
    "16:9": styles.image_169,
    "3:4": styles.image_34,
  }[image_aspect_ratio];

  return <PrismicNextImage className={styles_image} field={primary.image} />;
};

const _HyamPrismicSliceContact = (props: HyamPrismicSliceContactProps) => {
  const styles = props.styles as HyamPrismicSliceContactStyles;

  return (
    <div className={styles.container}>
      <div className={styles.left_container}>
        <HyamPrismicHeadlines
          slice={props.slice}
          layout="Left"
          stylesReplace={{
            headlines_container_left: styles.headlines_container,
            headline_left: styles.headline,
            headline_container: styles.headline_container,
            subheadline: styles.subheadline,
            eyebrow_headline_left: styles.eyebrow_headline,
          }}
        />
        <SliceContactForm {...props} />
      </div>
      <SliceContactImage {...props} />
      <SliceContactItems {...props} />
    </div>
  );
};

export const HyamPrismicSliceContact = withConfigure<
  HyamPrismicSliceContactProps,
  HyamPrismicSliceContactStyles
>({
  componentName: "HyamPrismicSliceContact",
  Component: _HyamPrismicSliceContact,
  moduleStyles,
});
