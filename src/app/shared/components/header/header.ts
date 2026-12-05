import { Component } from '@angular/core';
import { KENDO_BUTTONS } from "@progress/kendo-angular-buttons";
import { KENDO_INDICATORS } from "@progress/kendo-angular-indicators";
import { KENDO_AVATAR } from "@progress/kendo-angular-layout";
import { KENDO_NAVIGATION } from "@progress/kendo-angular-navigation";
import { bellIcon, menuIcon, SVGIcon } from "@progress/kendo-svg-icons";
import { KENDO_ICONS } from "@progress/kendo-angular-icons";

@Component({
  imports: [
    KENDO_BUTTONS,
    KENDO_AVATAR,
    KENDO_INDICATORS,
    KENDO_NAVIGATION,
    KENDO_ICONS,
  ],
  selector: 'app-header',
  styleUrl: './header.scss',
  templateUrl: './header.html',
})
export class Header {
  public menuIcon: SVGIcon = menuIcon;
  public bellIcon: SVGIcon = bellIcon;
  public kendokaAvatar =
    "https://demos.telerik.com/kendo-angular-ui/assets/navigation/appbar/kendoka-angular.png";
}
