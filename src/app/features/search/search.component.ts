import { Component, ChangeDetectionStrategy, inject, OnInit, DestroyRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { debounceTime, distinctUntilChanged } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { SearchFacade } from './search.facade';
import { MovieCardComponent } from '../../shared/components/movie-card.component';
import { WatchlistService } from '../../core/services/watchlist.service';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MovieCardComponent],
  templateUrl: './search.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SearchComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);
  
  readonly facade = inject(SearchFacade);
  readonly watchlistService = inject(WatchlistService);

  readonly searchForm: FormGroup = this.fb.group({
    query: [''],
    year: [''],
    minRating: [0]
  });

  ngOnInit(): void {
    // 1. Sync form with URL query params
    this.route.queryParams.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(params => {
      this.searchForm.patchValue(params, { emitEvent: false });
      // Query မရှိရင်လည်း facade ကို ခေါ်ပြီး state ကို reset လုပ်ခိုင်းမယ်
      this.facade.search(params['query'], params['year'], params['minRating']);
    });

    // 2. Listen to form changes with debounce
    this.searchForm.valueChanges
      .pipe(
        debounceTime(300),
        distinctUntilChanged((prev, curr) => JSON.stringify(prev) === JSON.stringify(curr)),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(values => {
        this.router.navigate([], {
          relativeTo: this.route,
          queryParams: values,
          queryParamsHandling: 'merge'
        });
      });
  }

  retry(): void {
    const { query, year, minRating } = this.searchForm.value;
    this.facade.search(query, year, minRating);
  }
}