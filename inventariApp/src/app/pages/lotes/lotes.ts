import { Component, OnInit } from '@angular/core';
import { LoteProducto } from '../../models/loteproducto';
import { LoteProductoService } from '../../services/loteproducto.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { SelectModule } from 'primeng/select';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { MultiSelectModule } from 'primeng/multiselect';
import { TagModule } from 'primeng/tag';
import { InputTextModule } from 'primeng/inputtext';
import { BadgeModule } from 'primeng/badge';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';

@Component({
  selector: 'app-lotes',
  imports: [CommonModule, FormsModule,TableModule, SelectModule, IconFieldModule, InputIconModule, MultiSelectModule, TableModule, TagModule, InputTextModule, BadgeModule,ButtonModule, CardModule],
  templateUrl: './lotes.html',
  styleUrl: './lotes.scss',
})
export class Lotes implements OnInit {

  lotes : LoteProducto[] = [];

  constructor(private loteService :LoteProductoService) {}

  ngOnInit(): void {
    this.loteService.getLotes().subscribe(data =>{
      this.lotes = data;
    });
  }



}
