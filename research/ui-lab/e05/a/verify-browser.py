"""Run from candidate directory: python verify-browser.py (Python Playwright, Chromium)."""
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from threading import Thread
from playwright.sync_api import sync_playwright
import shutil
root=Path(__file__).resolve().parent
handler=partial(SimpleHTTPRequestHandler,directory=str(root.parent))
server=ThreadingHTTPServer(("127.0.0.1",0),handler)
Thread(target=server.serve_forever,daemon=True).start()
url=f"http://127.0.0.1:{server.server_port}/a/?verification=1"
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=shutil.which("chromium"),args=["--no-sandbox"])
    context=browser.new_context(viewport={"width":1024,"height":768})
    page=context.new_page()
    errors=[]
    page.on("pageerror",lambda e: errors.append(str(e)))
    page.goto(url)
    assert page.locator(".setting strong").all_text_contents()==["3","7","2"]
    assert page.locator(".readout strong").all_text_contents()==["54","70","66"]
    assert page.locator("#save").is_disabled()
    page.get_by_role("button",name="Add finding").click()
    assert page.locator("#finding-feedback").inner_text()=="Choose valid equipment."
    page.get_by_role("button",name="Record finding for Intake valve").click()
    assert page.locator("#finding-component").input_value()=="valve"
    page.locator("#finding-text").fill("   ")
    page.get_by_role("button",name="Add finding").click()
    assert page.locator("#finding-feedback").inner_text()=="Enter a finding."
    page.locator("#finding-text").fill("<b>Valve finding</b>")
    page.get_by_role("button",name="Add finding").click()
    assert page.locator("#unresolved p").inner_text()=="<b>Valve finding</b>"
    assert page.locator("#unresolved p b").count()==0
    assert page.locator(".setting strong").all_text_contents()==["3","7","2"]
    for _ in range(4): page.get_by_role("button",name="Open Intake valve one step").click()
    page.get_by_role("button",name="Slower Pump drive one step").click()
    page.locator(".component").nth(2).locator("summary").click()
    page.locator("#setting-cooler").focus()
    for _ in range(4): page.locator("#setting-cooler").press("ArrowRight")
    assert page.locator(".setting strong").all_text_contents()==["7","6","6"]
    assert page.locator(".readout strong").all_text_contents()==["64","51","42"]
    page.get_by_role("button",name="Record finding for Cooling fan").click()
    page.locator("#finding-text").fill("Cooling finding")
    page.get_by_role("button",name="Add finding").click()
    assert page.locator("#open-count").inner_text()=="2 unresolved"
    for i in range(3):
        page.get_by_role("button",name=("Reopen" if i==1 else "Mark resolved")+": Intake valve — <b>Valve finding</b>").click()
        assert page.locator("#open-count").inner_text()==("2 unresolved" if i==1 else "1 unresolved")
    assert page.locator("#resolved strong").inner_text()=="Intake valve"
    assert page.locator("#unresolved strong").inner_text()=="Cooling fan"
    page.locator("#save").click()
    page.get_by_role("button",name="Faster Pump drive one step").click()
    assert "retained" in page.locator("#saved").inner_text()
    page.locator("#undo").click()
    assert "active" in page.locator("#saved").inner_text()
    page.reload()
    assert page.locator(".setting strong").all_text_contents()==["7","6","6"]
    assert "active" in page.locator("#saved").inner_text()
    assert page.locator("#open-count").inner_text()=="1 unresolved"
    for w,h in [(320,568),(768,1024),(1024,768),(1366,768)]:
        page.set_viewport_size({"width":w,"height":h})
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"),(w,h)
        assert page.locator("#finding-text").is_visible()
        assert page.locator(".paired button").first.bounding_box()["height"]>=44
    page.emulate_media(reduced_motion="reduce")
    assert page.locator(".rotor").first.evaluate("e=>getComputedStyle(e).transitionDuration")=="0s"
    page.emulate_media(reduced_motion="no-preference")
    assert page.locator(".rotor").first.evaluate("e=>getComputedStyle(e).transitionDuration")=="0.24s"
    page.locator("#motion-off").check()
    assert page.locator(".rotor").first.evaluate("e=>getComputedStyle(e).transitionDuration")=="0s"
    page.locator("#offline").click()
    page.wait_for_function("document.querySelector('#offline-status').textContent.includes('Offline ready')",timeout=20000)
    assert page.evaluate("navigator.serviceWorker.controller.scriptURL.endsWith('/a/sw.js')")
    assert page.evaluate("navigator.serviceWorker.getRegistration('/a/').then(r=>r.scope.endsWith('/a/'))")
    context.set_offline(True)
    page.reload(wait_until="load")
    assert page.locator("#open-count").inner_text()=="1 unresolved"
    page.get_by_role("button",name="Reopen: Intake valve — <b>Valve finding</b>").click()
    assert page.locator("#open-count").inner_text()=="2 unresolved"
    page.reload()
    assert page.locator("#open-count").inner_text()=="2 unresolved"
    page.once("dialog",lambda d:d.dismiss())
    page.locator("#reset").click()
    assert page.locator("#open-count").inner_text()=="2 unresolved"
    page.once("dialog",lambda d:d.accept())
    page.locator("#reset").click()
    assert page.locator(".setting strong").all_text_contents()==["3","7","2"]
    assert page.locator("#open-count").inner_text()=="0 unresolved"
    assert page.locator("#resolved li").count()==0
    assert "No configuration certified" in page.locator("#saved").inner_text()
    page.reload()
    assert page.locator("#open-count").inner_text()=="0 unresolved"
    assert not errors,errors
    print("Chromium browser checks PASS: workflow, literal display, reload, layouts, motion, offline, reset; no uncaught page errors.")
    browser.close()
server.shutdown()
