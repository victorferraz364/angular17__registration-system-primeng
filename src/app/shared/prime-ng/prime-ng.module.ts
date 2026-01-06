import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { TableModule } from "primeng/table";
import { InputTextModule } from 'primeng/inputtext';
import { AvatarModule } from 'primeng/avatar';
import { DialogModule } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';
import { CalendarModule } from 'primeng/calendar';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ToastModule } from 'primeng/toast';
import { ConfirmationService, MessageService } from 'primeng/api';
import { ProductService } from "../../tests/order-list/service/product.service";
import { OrderListModule } from 'primeng/orderlist';


@NgModule({
    imports: [
        ButtonModule,
        TableModule,
        FormsModule,
        DialogModule,
        InputTextModule,
        AvatarModule,
        CalendarModule,
        ConfirmDialogModule,
        ToastModule,
        ButtonModule,
      
],
    exports: [
        ButtonModule,
        TableModule,
        FormsModule,
        DialogModule,
        InputTextModule,
        AvatarModule,
        CalendarModule,
        ConfirmDialogModule,
        ToastModule
    ],
    declarations: [
    ],
    providers: [
        ConfirmationService,
        MessageService,
        ProductService,
    ]
})

export class PrimeNgModule {

}
