import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChartsComponent } from '../charts/charts.component';
import { Chart } from 'chart.js';
import ChartDataLabels from 'chartjs-plugin-datalabels';
import { UserService } from '../services/user.service';
import { AuthService } from '../services/auth.service';
import { GetTotalPriceMonthInterface } from '../models/getTotalPriceMonth-interface';
import { GetTotalClientRegisterMonthInterface } from '../models/getTotalClientRegisterMonth-interface';
import { TrazaFactureInterface } from '../models/trazaFacture';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  standalone: true,
  imports: [CommonModule, ChartsComponent],
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  constructor(
    private UserService: UserService,
    private authService: AuthService,
  ) { }

  TrazaFacture: TrazaFactureInterface[] = [];
  GetTotalPriceMonthInterface: GetTotalPriceMonthInterface[] = [];
  GetTotalClientRegisterMonthInterface: GetTotalClientRegisterMonthInterface[] = [];

  companyName = '';
  username    = '';
  today       = '';

  active = 0;
  inactive = 0;
  TotalUser = 0;
  isLoading = false;
  count_paid = "";
  valor_pending = 0;
  valor_ingreso = 0;
  valor_abone = 0;
  valor_egresses = 0;
  valor_caja_total = 0;

  ngOnInit(): void {
    const user = this.authService.getUser();
    if (user) {
      this.companyName = user.company_name || '';
      this.username    = user.username    || '';
    }
    const now  = new Date();
    const opts: Intl.DateTimeFormatOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    this.today = now.toLocaleDateString('es-CO', opts);
    this.renderClientsChart();
    this.renderContractsChart();
    this.renderIncomeChart();
    this.getTrazaFacture();
    this.getPriceEgresseAll();
  }

  getLastSixMonths() {
    const months = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
    const now = new Date();
    const currentMonth = now.getMonth(); // Obtén el mes actual (0-11)
    const lastSixMonths = [];
    
    for (let i = 5; i >= 0; i--) {
      const monthIndex = (currentMonth - i + 12) % 12; // Ajuste para el índice del mes
      lastSixMonths.push(months[monthIndex]);
    }

    return lastSixMonths;
  }

  renderClientsChart() {
    this.UserService.getTotalClientRegisterMonth().subscribe(
      (data: { data: GetTotalClientRegisterMonthInterface[] }) => {
        // Mapear los datos para obtener los meses y las sumas totales
        const chartData = data.data.map((e: GetTotalClientRegisterMonthInterface) => {
          return {
            month: e.month, // Asumiendo que month es el número del mes
            activeClient: e.activeClient,
            inactiveClient: e.inactiveClient,
          };
        });
  
        // Obtener los nombres de los meses y los valores para los datasets
        const labels = chartData.map((item: any) => this.getMonthName(item.month));
        const activeClientsData = chartData.map((item: any) => item.activeClient);
        const inactiveClientsData = chartData.map((item: any) => item.inactiveClient);
  
        new Chart("clientsChart", {
          type: 'line',
          data: {
            labels: labels,
            datasets: [{
              label: 'Registrados',
              data: activeClientsData,
              borderColor: 'rgb(75, 192, 192)',
              backgroundColor: 'rgba(75, 192, 192, 0.2)',
              fill: true,
            }, {
              label: 'Eliminados',
              data: inactiveClientsData,
              borderColor: 'rgb(255, 99, 132)',
              backgroundColor: 'rgba(255, 99, 132, 0.2)',
              fill: true,
            }]
          },
          options: {
            responsive: true,
          }
        });
      },
      (error) => {
        console.error('Error al obtener los ingresos mensuales', error);
        // this.alertService.showError('Error al obtener los ingresos mensuales');
      }
    );
  }

  renderContractsChart(): void {
    this.UserService.getCountUser().subscribe(
      (data) => {
        // Calcular el total
        const total = (parseInt(data.data.actives) + parseInt(data.data.inactive));

        this.active = (parseInt(data.data.actives));
        this.inactive = (parseInt(data.data.inactive));
        this.TotalUser = total;

        // Calcular los porcentajes
        const percentageActive = (data.data.actives / total * 100);
        const percentageInactive = (data.data.inactive / total) * 100;

        new Chart("contractsChart", {
          type: 'doughnut',
          data: {
            labels: ['Habilitados', 'Deshabilitados'],
            datasets: [{
              data: [data.data.actives, data.data.inactive],
              backgroundColor: ['rgb(75, 192, 192)', 'rgb(255, 99, 132)'],
            }]
          },
          options: {
            responsive: true,
            plugins: {
              datalabels: {
                display: true,
                color: '#fff', // Color del texto
                font: {
                  weight: 'bold',
                  size: 14,
                },
                formatter: (value: number, context: any) => {
                  // Obtener el índice del dataset
                  const index = context.dataIndex;
                  // Determinar el porcentaje basado en el índice
                  const percentage = index === 0 ? percentageActive : percentageInactive;
                  return `${percentage.toFixed(2)}%`; // Muestra el porcentaje con dos decimales
                }
              }
            }
          },
          plugins: [ChartDataLabels] // Agrega el plugin a la configuración
        });
      },
      (error) => {
        console.error('Error al obtener el conteo de usuarios', error);
      }
    );
  }

  getTrazaFacture() {
    this.UserService.getTrazaFacture().subscribe(
      (data) => {
        this.count_paid = data.data.count_paid;
        this.valor_pending = (parseInt(data.data.valor_pending) - (parseInt(data.data.valor_abone)));
        this.valor_ingreso = (parseInt(data.data.valor_ingreso) + (parseInt(data.data.valor_abone)));
      },
      (error) => {
        console.error('Error al obtener la traza de facturación', error);
      }
    );
  }

  getPriceEgresseAll() {
    this.UserService.getPriceEgresseAll().subscribe(
      (data) => {
        this.valor_egresses = parseInt(data.data[0].total_egresses);
        this.valor_caja_total = parseInt(data.data[0].net_value);
      },
      (error) => {
        console.error('Error al obtener los egresos', error);
      }
    );
  }

  renderIncomeChart() {
    this.UserService.getTotalPriceMonth().subscribe(
      (data: { data: GetTotalPriceMonthInterface[] }) => {
        // Mapear los datos para obtener los meses, sumas totales de ingresos y egresos
        const chartData = data.data.map((e: GetTotalPriceMonthInterface) => {
          return {
            month: e.month,
            total_sum: e.total_sum,
            total_egresses: e.total_egresses, // Suponiendo que total_egresses está disponible
          };
        });
  
        // Extraer las etiquetas de los meses
        const labels = chartData.map((item: GetTotalPriceMonthInterface) => this.getMonthName(item.month));
        // Extraer los valores de las sumas totales de ingresos y egresos
        const dataValues = chartData.map((item: GetTotalPriceMonthInterface) => item.total_sum);
        const dataValuesEgreso = chartData.map((item: GetTotalPriceMonthInterface) => item.total_egresses);
  
        new Chart("incomeChart", {
          type: 'line',
          data: {
            labels: labels, // Etiquetas de los meses
            datasets: [{
              label: 'Ingresos',
              data: dataValues, // Valores de las sumas totales de ingresos
              borderColor: 'rgb(54, 162, 235)',
              backgroundColor: 'rgba(54, 162, 235, 0.2)',
              fill: true,
            },
            {
              label: 'Egresos',
              data: dataValuesEgreso, // Valores de las sumas totales de egresos
              borderColor: 'rgb(255, 99, 132)',
              backgroundColor: 'rgba(255, 99, 132, 0.2)',
              fill: true,
            }]
          },
          options: {
            responsive: true,
          }
        });
      },
      (error) => {
        console.error('Error al obtener los ingresos mensuales', error);
      }
    );
  }

  // Método para obtener el nombre del mes a partir del número del mes
  getMonthName(month: number) {
    const monthNames = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];
    return monthNames[month - 1];
  }
}
