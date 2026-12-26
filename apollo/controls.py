def choose(page,button):
 if button=='#forward' and page.is_visible('#album'):
  page.click('#advance')
 elif button=='#photo' and page.is_visible('#compare'):
  page.click('#closePhoto')
 else:
  page.keyboard.press('Escape')
  page.click(button)
