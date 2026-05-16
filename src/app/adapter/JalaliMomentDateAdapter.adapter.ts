import { Inject, Injectable } from '@angular/core';
import { DateAdapter } from '@angular/material/core';
import moment from 'moment-jalaali';
import { MAT_DATE_LOCALE } from '@angular/material/core';
import { registerLocaleData } from '@angular/common';
import  localeFa from '@angular/common/locales/fa';

// Register Farsi locale
registerLocaleData(localeFa, 'fa');

// Custom Jalali Date Adapter
@Injectable()
export class JalaliMomentDateAdapter extends DateAdapter<moment.Moment> {
   constructor() {
    super();
    moment.locale('fa'); // Set moment to Farsi
  }

  override getYear(date: moment.Moment): number {
    return date.jYear();
  }

  override getMonth(date: moment.Moment): number {
    return date.jMonth();
  }

  override getDate(date: moment.Moment): number {
    return date.jDate();
  }

  override getDayOfWeek(date: moment.Moment): number {
    return date.day();
  }

  override getMonthNames(style: 'long' | 'short' | 'narrow'): string[] {
    const jMonths = [
      'فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور',
      'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند'
    ];
    if (style === 'short') {
      return jMonths.map(month => month.substring(0, 3));
    } else if (style === 'narrow') {
      return jMonths.map(month => month.charAt(0));
    }
    return jMonths; // long
  }

  override getDateNames(): string[] {
    return Array.from({ length: 31 }, (_, i) => (i + 1).toString());
  }

  override getDayOfWeekNames(style: 'long' | 'short' | 'narrow'): string[] {
    const days = [
      'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنج‌شنبه', 'جمعه', 'شنبه'
    ];
    if (style === 'short') {
      return days.map(day => day.substring(0, 3));
    } else if (style === 'narrow') {
      return days.map(day => day.charAt(0));
    }
    return days; // long
  }

  override getYearName(date: moment.Moment): string {
    return date.jYear().toString();
  }

  override getFirstDayOfWeek(): number {
    return 6; // Persian calendar starts on Saturday
  }

  override getNumDaysInMonth(date: moment.Moment): number {
    return moment.jDaysInMonth(date.jYear(), date.jMonth());
  }

  override clone(date: moment.Moment): moment.Moment {
    return date.clone();
  }

  override createDate(year: number, month: number, date: number): moment.Moment {
    return moment().jYear(year).jMonth(month).jDate(date);
  }

  override today(): moment.Moment {
    return moment();
  }

  override parse(value: any, parseFormat: string): moment.Moment | null {
    if (value && typeof value === 'string') {
      return moment(value, parseFormat, 'fa', true);
    }
    return value ? moment(value).locale('fa') : null;
  }

  override format(date: moment.Moment, displayFormat: string): string {
    return date.format(displayFormat);
  }

  override addCalendarYears(date: moment.Moment, years: number): moment.Moment {
    return date.clone().add(years, 'jYear');
  }

  override addCalendarMonths(date: moment.Moment, months: number): moment.Moment {
    return date.clone().add(months, 'jMonth');
  }

  override addCalendarDays(date: moment.Moment, days: number): moment.Moment {
    return date.clone().add(days, 'day');
  }

  override toIso8601(date: moment.Moment): string {
    return date.toISOString();
  }

  override isDateInstance(obj: any): boolean {
    return moment.isMoment(obj);
  }

  override isValid(date: moment.Moment): boolean {
    return date.isValid();
  }

  override invalid(): moment.Moment {
    return moment.invalid();
  }
}
