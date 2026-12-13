(() => {
  const get = id => document.getElementById(id)
  const links = new Map()
  const tell = message => { get('message').textContent = message }
  function render(){
    get('list').hidden = !links.size
    get('rows').replaceChildren()
    links.forEach((name,url) => {
      const row = document.createElement('div')
      const title = document.createElement('strong')
      title.textContent = name
      const open = document.createElement('button')
      open.textContent = 'Open in RedFox ↗'
      open.addEventListener('click', () => window.open("https://www.redfoxcrm.com/customer-portal/"+url,'_blank','noopener,noreferrer'))
      const remove = document.createElement('button')
      remove.textContent = 'Remove'
      remove.setAttribute('aria-label','Remove '+name)
      remove.addEventListener('click', () => {
        links.delete(url)
        render()
        tell('Property removed from this tab.')
      })
      row.append(title,open,remove)
      get('rows').append(row)
    })
  }

  get('access').addEventListener('submit', event => {
    event.preventDefault()
    const name = get('property').value.trim()
    if(!name) return tell('Enter a property name.')
    const value = get('link').value.trim()
    get('link').value = ''
    const match = /^https:\/\/(?:www\.)?redfoxcrm\.com\/customer-portal\/([A-Za-z0-9_-]{32,128})\/?$/.exec(value)
    if(!match) return tell('Use the complete RedFox customer portal link from your email.')
    if(links.has(match[1])) return tell('This link is already in the list.')
    links.set(match[1],name)
    get('access').reset()
    render()
    tell('Property added. Open in RedFox to verify access.')
    get('list').scrollIntoView({block:'nearest'})
  })
  function clear(){
    links.clear()
    get('access').reset()
    render()
    tell('')
  }
  get('clear').addEventListener('click',clear)
  window.addEventListener('pagehide',clear)
})()
