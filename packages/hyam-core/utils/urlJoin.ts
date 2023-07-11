import _urlJoin from "url-join";
import _ from "lodash";

const removeTrailingSlash = (str: string) => {
  return str.replace(/\/$/, "");
};

export const urlJoin = (...args: (string | undefined | null)[]) => {
  const argsWithDefaultEmptyStr = _.map(args, (arg) => arg || "");

  return removeTrailingSlash(_urlJoin(argsWithDefaultEmptyStr));
};
