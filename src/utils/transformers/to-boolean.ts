import { Transform, Type } from 'class-transformer';

const DEFAULT_TRUTHY_VALUES = [true, 'true', 1, '1'];

/**
 *
 * @param truthyValues `true, 'true', 1, '1'`
 */
export const ToBoolean =
  (truthyValues: any[] = DEFAULT_TRUTHY_VALUES): PropertyDecorator =>
  (target, key) => {
    Type(() => String)(target, key);
    Transform(({ value }) => truthyValues.includes(value), { toClassOnly: true })(target, key);
  };
