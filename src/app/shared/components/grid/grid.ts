import { Component, ViewChild } from '@angular/core';
import { SVGIcon, searchIcon, filePdfIcon, fileExcelIcon } from '@progress/kendo-svg-icons';
import { employees } from '../../constants/grid-data';
import {
  DataBindingDirective,
  KENDO_GRID,
  KENDO_GRID_EXCEL_EXPORT,
  KENDO_GRID_PDF_EXPORT,
} from "@progress/kendo-angular-grid";
import { SparklineComponent } from "@progress/kendo-angular-charts";
import { KENDO_ICONS } from "@progress/kendo-angular-icons";
import { KENDO_INPUTS } from "@progress/kendo-angular-inputs";
import { CurrencyPipe } from '@angular/common';
import { process } from '@progress/kendo-data-query';

@Component({
  imports: [    
    CurrencyPipe,
    KENDO_GRID,
    SparklineComponent,
    KENDO_INPUTS,
    KENDO_GRID_PDF_EXPORT,
    KENDO_GRID_EXCEL_EXPORT,
    KENDO_ICONS,],
  selector: 'app-grid',
  styleUrl: './grid.scss',
  templateUrl: './grid.html',
})
export class Grid {
  @ViewChild(DataBindingDirective) dataBinding!: DataBindingDirective;
  public gridData: unknown[] = employees;
  public gridView!: unknown[];
  public searchIcon: SVGIcon = searchIcon;

  public mySelection: string[] = [];
  public pdfSVG: SVGIcon = filePdfIcon;
  public excelSVG: SVGIcon = fileExcelIcon;

  public ngOnInit(): void {
    this.gridView = this.gridData;
  }

  public onFilter(value: Event): void {
    const inputValue = value;

    this.gridView = process(this.gridData, {
      filter: {
        logic: "or",
        filters: [
          {
            field: "full_name",
            operator: "contains",
            value: inputValue,
          },
          {
            field: "job_title",
            operator: "contains",
            value: inputValue,
          },
          {
            field: "budget",
            operator: "contains",
            value: inputValue,
          },
          {
            field: "phone",
            operator: "contains",
            value: inputValue,
          },
          {
            field: "address",
            operator: "contains",
            value: inputValue,
          },
        ],
      },
    }).data;

    this.dataBinding.skip = 0;
  }

  public getPhotoUrl(imgId: number): string {
    return `https://demos.telerik.com/kendo-angular-ui/assets/treelist/people/${imgId}.jpg`;
  }

  public getFlagUrl(country: string): string {
    const code = country.toLowerCase();
    return `https://demos.telerik.com/kendo-angular-ui/assets/grid/flags/${code}.png`;
  }
}
