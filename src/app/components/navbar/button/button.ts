import {Component} from '@angular/core';

@Component({
  selector: 'app-button',
  imports: [],
  templateUrl: './button.html',
  styleUrl: './button.css'
})
export class Button
{
isDark = false;

  ngOnInit() 
  {
    this.isDark = document.documentElement.classList.contains('dark');
  }

  toggleTheme() 
  {
    this.isDark = !this.isDark;
    if (this.isDark) 
      {
      document.documentElement.classList.add('dark');
    } 
    else 
    {
      document.documentElement.classList.remove('dark');
    }
  }
}

