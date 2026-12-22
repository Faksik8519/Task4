using Microsoft.AspNetCore.Mvc;

namespace Task4.Controllers
{
    public class GameController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
        public IActionResult Settings()
        {
            return View();
        }
    }
}
