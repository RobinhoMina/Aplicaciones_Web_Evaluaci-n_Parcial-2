using Microsoft.AspNetCore.Mvc;
using SportsEventManagementSystem.Server.Data;
using SportsEventManagementSystem.Server.Models;
using Microsoft.EntityFrameworkCore;

namespace SportsEventManagementSystem.Server.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ParticipantsController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public ParticipantsController(ApplicationDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<Participant>>> GetAll()
        {
            return await _context.Participants.ToListAsync();
        }

        [HttpPost]
        public async Task<ActionResult<Participant>> Create(Participant p)
        {
            _context.Participants.Add(p);
            await _context.SaveChangesAsync();
            return CreatedAtAction(nameof(GetAll), new { id = p.ParticipantId }, p);
        }
    }
}
