import { Component, OnInit, ViewChild, ElementRef, ChangeDetectorRef, Input, Output, EventEmitter } from '@angular/core';
import { fromEvent } from 'rxjs';
import { debounceTime, distinctUntilChanged, tap } from 'rxjs/operators';
import { BreakpointObserver, BreakpointState, MediaMatcher } from '@angular/cdk/layout';

@Component({
  selector: 'app-standalone-toolbar',
  templateUrl: './standalone-toolbar.component.html',
  styleUrls: ['./standalone-toolbar.component.scss']
})
export class StandaloneToolbarComponent implements OnInit {

  public appName: string = 'Dijital Asistan';
  logoSrc: string = 'assets/logo.png'; // Will use a placeholder if logo doesn't exist
  globalLogo = 'assets/logo.png';

  user: any = {};
  defaultUserLogoSrc: string = 'https://ui-avatars.com/api/?name=Mock+User&background=random';

  sidenavMode: 'over' | 'push' | 'side' = 'side';
  sidenavOpened = true;

  @ViewChild('searchInput') searchInputField!: ElementRef;

  searchPlaceHolder = 'Arama...';
  searchEnabled = true;
  showSearch = false;
  searchText = '';

  @Input() breadcrumbs: Array<{ label: string, url: string }> = [];
  @Output() menuClick = new EventEmitter<void>();
  @Output() searchChange = new EventEmitter<string>();

  meydanBreadcrumb: string = 'Yukleniyor...';

  projectCluster = 'TEST';

  constructor(
    public breakpointObserver: BreakpointObserver,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    // Mock user
    this.user = {
      isAdmin: true,
      fullName: 'Mock User',
      username: 'mockkullanici',
      email: 'mock@example.com',
      avatarUrl: this.defaultUserLogoSrc,
      lastLogin: new Date()
    };

    // Internally fetch/Mock Meydan data simulating an internal service call
    setTimeout(() => {
      this.meydanBreadcrumb = 'Meydan / A Projesi';
    }, 1500);
  }

  ngAfterViewInit() {
    if (this.searchInputField) {
      fromEvent(this.searchInputField.nativeElement, 'keyup')
        .pipe(
          debounceTime(500),
          distinctUntilChanged(),
          tap(() => {
            this.searchTextUpdated();
          })
        )
        .subscribe();
    }
  }

  logout() {
    console.log('Logged out');
  }

  toggleSidenav() {
    this.menuClick.emit(); // Emit event to consuming application
  }

  goBack() {
    console.log('Go back');
  }

  routeToMeydan() {
    console.log('Routing to Meydan');
  }

  displaySearchMode(): boolean {
    return this.searchEnabled && this.showSearch;
  }

  openSearch() {
    if (this.searchEnabled) {
      this.showSearch = true;
      setTimeout(() => {
        if (this.searchInputField) {
          this.searchInputField.nativeElement.focus();
          this.searchInputField.nativeElement.setSelectionRange(0, 0);
        }
      }, 10);
    }
  }

  closeSearch() {
    if (this.searchEnabled) {
      this.showSearch = false;
      if (this.searchText.length) {
        this.searchText = '';
        this.searchTextUpdated();
      }
    }
  }

  public searchTextUpdated() {
    this.searchChange.emit(this.searchText); // Emit event to consuming app
  }

  openProfile(): void {
    console.log('Opened Profile');
  }
}

