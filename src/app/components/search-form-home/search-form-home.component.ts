import { ToasterService } from '@core/services/toaster.service';
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ComponentsModules } from "../component.module";
import { FormBuilder, FormGroup } from '@angular/forms';
import { JobService } from '@app/services/job.service';
import { TechnicalOptionsService } from '@app/services/technicalOptions.service';
import { ProvincesService } from '@services/provinces.service';
import { TranslateService } from '@ngx-translate/core';
import { CityService } from '@app/services/city.service';
import { SearchJobsQueryDto } from '@app/models/job.model';

@Component({
  selector: 'app-search-form-home',
  templateUrl: './search-form-home.component.html',
  styleUrls: ['./search-form-home.component.scss'],
  standalone:false,
  providers: [TechnicalOptionsService,JobService,ProvincesService,CityService],
})
export class SearchFormHomeComponent implements OnInit {
 searchForm: FormGroup = new FormGroup({});
 jobCategoryOptions = [];
 technicalOptions = [];
 cityOptionsFiltered: any[] = []
 provinceOptions: any[] = [];
 selectedProvince: any = null
 @ViewChild('SearchBoxBorderRef') public  SearchBoxBorderRef!: ElementRef;

  constructor(private _jobService : JobService,
    private _technicalOptionsService : TechnicalOptionsService,
    private _provincesService: ProvincesService,
    private _cityService: CityService,
    public translate: TranslateService,private _fb: FormBuilder,private _toasterService: ToasterService) { }

  ngOnInit() {
    this.initForm();
  }

  initForm() {
    this.searchForm = this._fb.group({
      jobCategory: ['',null],
      technicalOptions: ['',null],
      province: ['',null],
      city: ['',null],
    });
    this.GetJobCategories();
     this.GetTechnicalOptions();
     this.GetProvinces();
  }
  GetProvinces() {
    let province = this._provincesService.GetAllProvinces().subscribe({
      next:(res)=>{
        this.provinceOptions = res.value;

      },
      error:(err)=>{
        console.log(err,'err')
      }
    });
  }
  GetTechnicalOptions() {
    let technicalOptions = this._technicalOptionsService.GetTechnicalOptions().subscribe({
      next:(res)=>{
        console.log(res,'res')
        this.technicalOptions = res;
      },
      error:(err)=>{
        console.log(err,'err')
      }
    });
  }
  onSubmit() {
    if (this.searchForm.valid) {
      console.log(this.searchForm.value)
      this.search();
    }
  }

  GetJobCategories(){
    this._jobService.GetJobsByCategory("").subscribe((res: any) => {
      this.jobCategoryOptions = res.value.map((respo: any) => ({
        value: respo.value || '',
        label: respo.label || '',
      }))
    })
  }
  handleProvinceChange(event: any) {
    this.selectedProvince = event.value;
    this.searchForm.get("city")?.setValue("");
    const selectedProvince = this.provinceOptions.find(province => province.value === this.selectedProvince);
    if (selectedProvince) {
      debugger
      var response = this.getCityById(selectedProvince.value)
    } else {
      this.cityOptionsFiltered = [];
    }
  }

  getCityById(provinceId: string) {
    this._cityService.GetCityById(Number(provinceId)).subscribe({
      next:(res) =>{
      console.log(res, 'res getProvinceById');
      debugger
      if (res) {
        this.cityOptionsFiltered = []
        this.cityOptionsFiltered = res.map((city: any) => ({
          value: city.id,
          label: city.label
        }));
      }
      },
      error:(err) => {
        console.log(err,'err')
      }
    })
  }

  search(){
    if(this.searchForm.get("province")?.value == "" ||
       this.searchForm.get("province")?.value == null ||
       this.searchForm.get("province")?.value == undefined){
        this._toasterService.showError("استان را وارد کنید")
    }
    if(this.searchForm.get("city")?.value == "" ||
       this.searchForm.get("city")?.value == null ||
       this.searchForm.get("city")?.value == undefined){
        this._toasterService.showError("شهر را وارد کنید")
    }
    if(this.searchForm.get("jobCategory")?.value == "" ||
       this.searchForm.get("jobCategory")?.value == null ||
       this.searchForm.get("jobCategory")?.value == undefined){
        this._toasterService.showError("دسته بندی شغلی را وارد را وارد کنید")
    }
     if(this.searchForm.get("technicalOptions")?.value == "" ||
       this.searchForm.get("technicalOptions")?.value == null ||
       this.searchForm.get("technicalOptions")?.value == undefined){
        this._toasterService.showError("دسته بندی ارشدیت را وارد را وارد کنید")
    }
    let model : SearchJobsQueryDto = {
      province : this.searchForm.get("province")?.value,
      city : this.searchForm.get("city")?.value,
      jobCategory : this.searchForm.get("jobCategory")?.value,
      technicalOptions : this.searchForm.get("technicalOptions")?.value,
      PageNumber:1,
      PageSize: 10,
    }
    this._jobService.SearchJobs(model).subscribe({
      next:(res)=>{
        console.log(res,'res')
      },
      error:(err)=>{
        console.log(err,'errr')
      }
    })
  }
}
