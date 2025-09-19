using Microsoft.AspNetCore.Mvc;
using SportsEventManagementSystem.Server.Data;
using SportsEventManagementSystem.Server.Models;
using Microsoft.EntityFrameworkCore;

namespace SportsEventManagementSystem.Server.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class EventsController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public EventsController(ApplicationDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<Event>>> GetAll()
        {
            return await _context.Events.ToListAsync();
        }

        [HttpPost]
        public async Task<ActionResult<Event>> Create(Event evt)
        {
            _context.Events.Add(evt);
            await _context.SaveChangesAsync();
            return CreatedAtAction(nameof(GetAll), new { id = evt.EventId }, evt);
        }
    }
}
