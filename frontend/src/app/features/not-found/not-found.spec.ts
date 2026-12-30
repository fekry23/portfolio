import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../../app.routes';

describe('Not found page', () => {
  // CloudFront needs /404. Visitors arrive on the address they typed.
  for (const address of ['/404', '/no-such-page', '/no/such/page']) {
    it(`shows for ${address} and links to the home page`, async () => {
      TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
      const page = (await RouterTestingHarness.create(address)).routeNativeElement!;
      expect(page.querySelector('h1')!.textContent).toBe('Broken on purpose');
      expect(page.querySelector('a')!.getAttribute('href')).toBe('/');
    });
  }
});
